from html.parser import HTMLParser

class JSParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_script = False
        self.js_code = ""

    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            # Ignore external scripts
            if not any(attr[0] == 'src' for attr in attrs):
                self.in_script = True

    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_script = False

    def handle_data(self, data):
        if self.in_script:
            self.js_code += data

parser = JSParser()
with open('ai-city-os.html', 'r', encoding='utf-8') as f:
    parser.feed(f.read())

with open('temp.js', 'w', encoding='utf-8') as f:
    f.write(parser.js_code)

print("Extracted JS.")
