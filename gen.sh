rm slides/list.txt
names=$(ls ./slides/ | grep -E '\.(json|md|mdx|txt)')
for t in $names; do {
	name=$(echo ./slides/$t)
#	count=$(grep -E '(-----|\},\{|\}, \{)' -- $name | wc -l)
	count=$(grep -E '(-----|\},\{)' -- $name | wc -l)
	echo $t $count >> ./slides/list.txt
}; done
cat ./slides/list.txt
