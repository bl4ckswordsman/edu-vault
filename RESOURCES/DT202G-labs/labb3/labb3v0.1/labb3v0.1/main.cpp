//Author
//L3 Minnet - DT202G

#include <iostream>
#include <iomanip>
#include <chrono>
#include <ctime>

void menu() {
	std::cout << " (1)\tChoose 1 GiB chunks\n (2)\tChoose 1 KiB chunks\n" << std::endl;
	std::cout << "\n\tMake a choice: ";
}

int main() {
	int KiB1 = pow(2,10) / sizeof(int64_t);			//1 KibiByte chunk
	int GiB1 = pow(2,30) / sizeof(int64_t);			//1 GibiByte chunk
	int chunk_size;
	
	menu();
	int choice;
	std::cin >> choice;
	if (choice == 1) { chunk_size = GiB1; }
	else if (choice == 2) { chunk_size = KiB1; }
	else { return -1; }
	std::cout << std::endl;


	auto start = std::chrono::system_clock::now();
	auto i = 0;
	int64_t Bsize = 0;
		try {
			while (1) {
				new int64_t[chunk_size];
				Bsize += chunk_size * 8;		//sizeof int64_t = 8 bytes
				i++;
				if (chunk_size==KiB1 && i == KiB1){
					std::cout << "\r" << "Memory allocated: " << Bsize << " B         ";
					i = 0;
				}
				else if (chunk_size == GiB1) {
					std::cout << "\r" << "Memory allocated: " << Bsize << " B         ";
				}
			}
		}
		catch (std::bad_alloc& e) {
			std::cout << "\r" << "Memory allocated: " << Bsize << " B            ";
			std::cerr << "\n Allocation error: " << e.what() << std::endl;
			auto end = std::chrono::system_clock::now();
			std::chrono::duration<double> exetime = (end - start);
			auto dur = exetime.count();
			std::cout << "\n Error occurred after " << dur << "seconds of execution." << std::endl;
			return -1;
		}
		
				
	return 0;
}