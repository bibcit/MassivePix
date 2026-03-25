"""
This script uses the Bibcit API to convert a PDF file to Markdown format.
It sends a POST request with the PDF file and saves the response as a Markdown file.
Make sure to replace the API key with your actual key.
"""

import requests

pdf_file_path = "input.pdf"  # replace with the path to your PDF file

with open(pdf_file_path, "rb") as f:
    files = {"file": (pdf_file_path, f)}
    headers = {
        "Bibcit-Key": "YOUR_API_KEY",  # replace with your actual API key
    }
    response = requests.post(
        "https://api.bibcit.com/api/massivepix/ftom",
        headers=headers,
        files=files,
    )

markdown_content = response.text

"""
The markdown_content variable now contains the converted Markdown text. You can save it to a file or use it as needed.
In this example, we save it to 'output.md'.
Make sure to have the necessary permissions to write to the file system.
You can also chain it with massivemark api to further process the markdown content to html, docx or Ragable pdf.
"""

with open("output.md", "w", encoding="utf-8") as f:
    f.write(markdown_content)
