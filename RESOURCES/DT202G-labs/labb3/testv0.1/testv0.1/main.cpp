#include <iostream>


int main() {
	int number1;
	std::cout << "Enter number: ";
	std::cin >> number1;
	std::cout << std::endl;
	auto number2 = sqrt(number1);
	std::cout << "  sqrt== " << number2 << std::endl;
	long long num = 1'048'576 * 7000;
	std::cout << "  bigno== " << num << std::endl;

	long test1 = 10;
	long test2 = test1 * 890000000;
	std::cout << test2;


	return 0;
}