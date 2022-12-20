# Author (user)
# Labb4 v2 - DT202G
import random
import time
import threading

lockW = threading.Lock()  # Writing lock
lockR = threading.Semaphore(3)  # Reading lock/semaphore, allowing max. 3 acquisitions

global resource  # Shared resource, text string
resource = "Default value"


class writer1(threading.Thread):
    def run(self):                                  # random sleep of up to 300 ms to simulate random start time
        time.sleep(random.randint(0, 3) / 10)       # and simultaneousness (Courtesy of Jimmy Åhlander)

        if (not lockW.locked() and lockR._value == 3):   # lockR._value returns 3 when no readers have acquired
                                                         # the lockR semaphore, i.e. no readers are reading
            lockW.acquire()
            print(self.name, " (writer1) is writing date to resource")
            global resource
            resource = time.strftime("%Y-%m-%d %H:%M:%S")
            print(self.name, "(writer1) is leaving")
            lockW.release()


class writer2(threading.Thread):
    def run(self):
        time.sleep(random.randint(0, 3) / 10)
        if (not lockW.locked() and lockR._value == 3):
            lockW.acquire()
            print(self.name, " (writer2) is writing date in reverse to resource")
            global resource
            resource = time.strftime("%Y-%m-%d %H:%M:%S")[::-1]
            print(self.name, " (writer2) is leaving")
            lockW.release()


class reader(threading.Thread):
    def run(self):
        time.sleep(random.randint(0, 3) / 10)
        if (not lockW.locked()):
            lockR.acquire()
            # print(lockR._value, "\n") # number of free spots in the semaphore
            print(self.name, " (reader) is reading from resource")
            print(resource)
            print(self.name, " (reader) is leaving")
            lockR.release()


for counter in range(10):  # limiting the infinity of the runs to 10
    tw1 = writer1()
    tw1.start()
    tw2 = writer2()
    tw2.start()

    for i in range(3):
        t = reader()
        t.start()
    time.sleep(0.2)                #slowing it down during tests
