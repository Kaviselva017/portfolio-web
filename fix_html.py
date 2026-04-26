import re

file_path = 'ai-city-os.html'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix target="_blank"
# First we find all a tags
def add_rel(match):
    tag_content = match.group(0)
    if 'target="_blank"' in tag_content and 'rel=' not in tag_content:
        return tag_content.replace('target="_blank"', 'target="_blank" rel="noopener noreferrer"')
    elif 'target="_blank"' in tag_content and 'rel=' in tag_content:
        # If it has rel, we should probably append to it, but assuming it doesn't have it based on the previous check
        pass
    return tag_content

content = re.sub(r'<a\s+[^>]*>', add_rel, content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("HTML properties fixed.")
