from fpdf import FPDF
import os
import json

# Create notes directory if it doesn't exist
if not os.path.exists("notes"):
    os.makedirs("notes")

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 15)
        self.cell(0, 10, 'Kaksha E-Learning', 0, 1, 'C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, 'Page ' + str(self.page_no()), 0, 0, 'C')

def create_pdf(filename, title, content_list):
    pdf = PDF()
    pdf.add_page()
    
    # Title
    pdf.set_font('Arial', 'B', 16)
    pdf.cell(0, 10, title, 0, 1, 'L')
    pdf.ln(5)
    
    # Content
    pdf.set_font('Arial', '', 12)
    
    if isinstance(content_list, list):
        for line in content_list:
            # Handle minimal HTML tags if present (very basic strip)
            clean_line = line.replace('<ul>', '').replace('</ul>', '').replace('<li>', '- ').replace('</li>', '')
            pdf.multi_cell(0, 10, clean_line)
            pdf.ln(2)
    else:
        # String content
        clean_content = content_list.replace('<ul>', '').replace('</ul>', '').replace('<li>', '- ').replace('</li>', '')
        pdf.multi_cell(0, 10, clean_content)
    
    filepath = f"notes/{filename}"
    pdf.output(filepath, 'F')
    print(f"Generated: {filepath}")

def load_data():
    try:
        with open('data/courses.json', 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        print("Error: data/courses.json not found.")
        return {}

def main():
    data = load_data()
    
    # Generate Course Notes
    modules = data.get('modules', {})
    for subject, details in modules.items():
        filename = f"{subject.replace(' ', '_').replace('/', '_')}_Notes.pdf"
        create_pdf(filename, details.get('title', f'{subject} Notes'), details.get('content', ''))

    # Generate PYQs
    pyqs = data.get('pyqs', {})
    for year, questions in pyqs.items():
        filename = f"PYQ_{year}.pdf"
        title = f"Previous Year Questions - {year}"
        create_pdf(filename, title, questions)

if __name__ == "__main__":
    main()
