# Author (user)
# Labb4 v3 - DT202G
import random
import time
import threading

sema_count = 3
delay = 1;
lockW = threading.Lock()                    # Writing lock
lockR = threading.Semaphore(sema_count)     # Reading lock/semaphore, allowing max. 3 acquisitions

global resource  # Shared resource, text string
resource = "Default value"


def fill_lock_r():
    for it in range(sema_count):
        lockR.acquire()


def free_lock_r():
    for it in range(sema_count):
        lockR.release()


def writer1():  # random sleep of up to 300 ms to simulate random start time
    while True:
        lockW.acquire()
        fill_lock_r()
        print(" (writer1) is writing date to resource")
        global resource
        resource = time.strftime("%Y-%m-%d %H:%M:%S")
        print("(writer1) is leaving")
        lockW.release()
        free_lock_r()
        time.sleep(delay);


def writer2():
    while True:
        lockW.acquire()
        fill_lock_r()
        print(" (writer2) is writing date in reverse to resource")
        global resource
        resource = time.strftime("%Y-%m-%d %H:%M:%S")[::-1]
        print(" (writer2) is leaving")
        lockW.release()
        free_lock_r()
        time.sleep(delay);


def reader():
    while True:
        if not lockW.locked():
            lockR.acquire()
            # print(lockR._value, "\n") # number of free spots in the semaphore
            print(" (reader) is reading from resource")
            print(resource)
            print(" (reader) is leaving")
            lockR.release()
            time.sleep(delay);


r1 = threading.Thread(target=reader)
r2 = threading.Thread(target=reader)
r3 = threading.Thread(target=reader)

w = threading.Thread(target=writer1)
wR = threading.Thread(target=writer2)

w.start()
wR.start()
r1.start()
r2.start()
r3.start()

