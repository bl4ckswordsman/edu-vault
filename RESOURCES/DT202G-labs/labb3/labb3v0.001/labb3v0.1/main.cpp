//Author
//L3 Minnet - DT202G

#include <iostream>
//#include <cmath>
#include <iomanip>
#include <chrono>
#include <ctime>


int main() {
	static long long KiB1 = 1024;				//Size: 1 KibiByte
	static long long GiB1 = 1'048'576;			//Size: 1 GibiByte
	long long KiB_size;
	std::cout << " (1)\tAllocate 1 KiB\n (2)\tAllocate 1 GiB\n (3)\tChose the size (in KiB) to be allocated"<<std::endl;
	int choice;
	std::cout << "\n\tMake a choice: ";
	std::cin >> choice;
	if (choice == 1) { KiB_size = KiB1; }
	else if (choice == 2) { KiB_size = GiB1; }
	else if (choice == 3) {
		std::cout << "\tChoose the size (in KiB): ";
		std::cin >> KiB_size;}
	else { return -1; }
	
	std::cout << std::endl;
	long long B_size = KiB_size * KiB1;
	long long iteration_reps = (sqrt(B_size)) / 2;
		
	std::cout.setf(std::ios::fixed, std::ios::floatfield);
	std::cout << std::setprecision(2);

	auto start = std::chrono::system_clock::now();
	while (1) { int64_t* new_arr = new int64_t[10'000'000]; }
		/*for (auto i = 1; i< iteration_reps + 1; i++) {
			try {
			int64_t* new_arr = new int64_t[i];
			
			}
			catch (std::bad_alloc& e) {
				std::cerr << "\n Allocation error: " << e.what() << std::endl;
				auto end = std::chrono::system_clock::now();
				std::chrono::duration<double> exetime = (end - start);
				auto dur = exetime.count();
				std::cout << "\n Error occurred after " << dur << "seconds of execution." << std::endl;
				return -1;
			}
			std::cout << "\r" << "Memory allocated: " << (pow(i,2)*4)/ KiB1 << " KiB / "
			<< (pow(i, 2) * 4)/(KiB1*KiB1) << " MiB / " << (pow(i, 2) * 4) / (KiB1*GiB1) << " GiB                        ";

			/*while (i == (iteration_reps)) {
			}


		}*/
	auto end = std::chrono::system_clock::now();
	std::chrono::duration<double> exetime = (end - start);
	auto dur = exetime.count();
	std::cout << "\n Program finished executing in " << dur << "seconds." << std::endl;
				
	return 0;
}