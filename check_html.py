from html.parser import HTMLParser

class MyParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.warnings = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        
        if tag in ['input', 'textarea']:
            if attr_dict.get('type') != 'hidden' and attr_dict.get('type') != 'submit':
                # Check for id to see if a label could match it (we won't trace it all but just check placeholder/aria-label/title)
                if 'placeholder' not in attr_dict and 'aria-label' not in attr_dict and 'title' not in attr_dict:
                    self.warnings.append(f"{tag} without placeholder, aria-label, or title")

parser = MyParser()
with open('ai-city-os.html', 'r', encoding='utf-8') as f:
    parser.feed(f.read())

print("Warnings found:")
for w in parser.warnings:
    print(w)
