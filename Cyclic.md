You will see that the flag file and intro2pwn3 are owned by the same user, and that the suid bit is set for intro2pwn3. This means that the program will keep its permissions when it executes. Please answer question 1.

If you view the c code, you may notice the print_flag() function, which will open the flag with the permissions we need. The issue is that the function does not run in the program, the program simply calls start() then ends. What if we could redirect the execution somehow? In fact, we can!

This program is vulnerable to a buffer overflow, because it uses the gets() function, which does not check to see if the user input is actually in bounds (you can read about this [here](https://faq.cprogramming.com/cgi-bin/smartfaq.cgi?answer=1049157810&id=1043284351)). In our case, the name variable has 24 bytes allocated, so if we input more than 24 bytes, we can write to other parts of memory. Please answer question 2.

An important part of the memory we can overwrite is the instruction pointer (IP), which is called the `eip on 32-bit machines, and rip on 64-bit machines.` The IP points to the next instruction to be executed, so if we redirect the eip in our binary to the print_flag() function, we can print the flag.


>Cyclic tool

To control the IP, the first thing we need do is to is overflow the stack with a pattern, so we can see where the IP is. I have provided the alphabet file as a pattern. Let's fire up gdb!

![[Pasted image 20230217105029.png]]

To run a program in gdb, type `r`. You will see the program function normally. If you want to add an input from a text file, you use the "<" key, as such: `r < alphabet`

![[Pasted image 20230217105213.png]]

We've caused a segmentation fault, and you may observe that there is an invalid address at 0x4a4a4a4a. If you scroll up, you can see the values at each register. For eip, it has been overwritten with 0x4a4a4a4a.

Great, now we see that we can control the eip! Before we move on, I would like to talk about patterns. The alphabet file was useful here, but it can be time consuming to type all of that into a file (or write a script for it) every time you want to test a buffer overflow, and if the buffer is large, the alphabet file might not be big enough. This is where the cyclic tool comes in. The cyclic tool can be used both from the command line and in python scripts. The command line format is "cyclic number", like:
`cyclic 100`

This will print out a pattern of 100 characters Please quit gdb by typing "quit". If you have used pattern_create from the Metasploit Framework, this is works in a similar way. We can create a pattern file like this:

`cyclic 100 > pattern`

and then run the pattern file as input in gdb like we did with the alphabet file. Once again, we have a seg-fault and the eip is filled with `"jaaa"`. 


>pwning to the flag 

﻿We can now begin to develop our exploit. To use pwntools in a python file, create a python file (mine is pwn_cyclic.py) and import the pwntools module at the top of the file:

`from pwn import *`

We can then use the cyclic function within the python code:

`padding = cyclic(100)`

Our padding is the space we need to get to the eip, so 100 is not the number we need. We need our padding to stop right before 'jaaa' so that we can fill in the eip with our own input. Luckily, there is a function in pwntools called cyclic_find(), which will find this automatically. Please replace the 100 with cyclic_find('jaaa'):

`padding = cyclic(cyclic_find('jaaa'))`

What do we fill the eip with? For now, to make sure we have the padding correct, we should fill it with a dummy value, like 0xdeadbeef. We cannot, of course, simply write "0xdeadbeef" as a string, because the computer would interpret it as ascii, and we need it as raw hex. Pwntools offers an easy way to do this, with the p32() function (and p64 for 64-bit programs). This is similar to the struct.pack() function, if you have ever used it. We can add this to our code:

`eip = p32(0xdeadbeef)`.

our code should look like this 

```
from pwn import *

padding = cyclic(cyclic_find('jaaa'))

eip = p32(0xdeadbeaf)

payload = padding + eip

print(payload)

```

result:
```
buzz@intro2pwn:~/IntroToPwntools/IntroToPwntools/cyclic$ python2 exp.py 
aaaabaaacaaadaaaeaaafaaagaaahaaaiaaa\xaf\xbe\xad
```

![[Pasted image 20230217231241.png]]
cool we overwrite the eip 

![[Pasted image 20230217231541.png]]
the `print flag` func is in addr `0x08048536`. now let's update the eip with `0x08048536`.

```
buzz@intro2pwn:~/IntroToPwntools/IntroToPwntools/cyclic$ ./intro2pwn3 < attack 
I run as dizmas.
Who are you?: Getting Flag:
flag{13@rning_2_pwn!}
buzz@intro2pwn:~/IntroToPwntools/IntroToPwntools/cyclic$ 
```
great we got the flag 
