#!/bin/sh
#Author (user)
#Labb2 uppgift 5 - DT202G


displayhelp() {
	GREEN=$(tput setaf 2)   	#Green color
	NORMAL=$(tput sgr0)     	#Normal terminal text color
	echo "Usage: shelfshorter [-p|-s{i|n|v|l|b|h}]"
	printf "Used primarly ${GREEN}for"${NORMAL}" sorting furniture data which is "
	printf "${GREEN}read"${NORMAL}" through stdin.\n"
	printf "   -p \t\t print data contents and ${GREEN}exit\n"${NORMAL}
	printf "   -s \t\t sort by additional argument: id (i), \n\t\t    name (n), weight (v), length (l), 
	\t\t    width (b), height (h), print data contents\n\t\t    contents and " 
	printf "${GREEN}exit"${NORMAL}"\n${GREEN}   --help"${NORMAL}
	printf "\t    display this ${GREEN}help"${NORMAL}" and ${GREEN}exit\n"${NORMAL}
}


case "$1" in
    -p |  --) cat $2 > sourcef1					#Saves the file content in a temporary file
		sed -i 's/\t/,/g' sourcef1 				#Replaces the tabs with commas and prints the content 
		column -t -s $"," sourcef1;;			# in columns with the comma as field separator
    -s | --) cat $3 > sourcef
		sed -i 's/\t/,/g' sourcef;		
		head -1 sourcef > headl					#Saves the table header in a temporary file
		tail -n +2 sourcef > tempf				# and the table content in another
		 
        case "$2" in							#Performs sorting by columns separated by commas
            i) sort -t "," -nk1 tempf > tempf2
				column -t -s $"," headl tempf2 ;;
            n) sort -t "," -nk2 tempf > tempf2 
				column -t -s $"," headl tempf2 ;;
            v) sort -t "," -nk3 tempf > tempf2 
				column -t -s $"," headl tempf2 ;;
            l) sort -t "," -nk4 tempf > tempf2 
				column -t -s $"," headl tempf2 ;;
            b) sort -t "," -nk5 tempf > tempf2 
				column -t -s $"," headl tempf2 ;;
            h) sort -t "," -nk6 tempf > tempf2 
				column -t -s $"," headl tempf2 ;;
            *) echo "Argument error: $2" ;;
        esac
		rm tempf tempf2 headl sourcef ; shift 2 ; exit 2 ;;		#Deletes temporary files
    - | --help) displayhelp ; shift ; exit 2 ;; 
    *) echo "Argument error: $1" ; exit 2 ;;
esac
rm sourcef1
