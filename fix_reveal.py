import re

file_path = 'ai-city-os.html'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# For timeline-item and project-card, remove reveal and reveal-delay classes
# They look like: class="timeline-item reveal" or class="project-card reveal reveal-delay-1"
# Let's just remove ' reveal', ' reveal-delay-1', ' reveal-delay-2', ' reveal-delay-3' from those classes.

def fix_class(match):
    class_attr = match.group(0)
    # Remove reveal and reveal-delay-X
    class_attr = re.sub(r'\s+reveal(-delay-\d+)?', '', class_attr)
    return class_attr

# We match class="timeline-item ..." and class="project-card ..."
content = re.sub(r'class="timeline-item[^"]*"', fix_class, content)
content = re.sub(r'class="project-card[^"]*"', fix_class, content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Removed conflicting reveal classes from GSAP animated elements.")
