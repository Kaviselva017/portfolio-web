import re

file_path = 'ai-city-os.html'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix clip-path
content = re.sub(
    r'(\s*)clip-path:\s*(polygon\([^)]+\));',
    r'\1-webkit-clip-path: \2;\1clip-path: \2;',
    content
)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("CSS properties fixed.")
