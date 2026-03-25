/**
 * This script uses the Bibcit API to convert a PDF file to Markdown format. 
 * It sends a POST request with the PDF file and saves the response as a Markdown file. 
 * Make sure to replace the API key with your actual key.
 */

import fs from 'fs';

const formdata = new FormData();
const pdfFilePath = 'input.pdf'; // replace with the path to your PDF file
const pdfContent = new Blob([fs.readFileSync(pdfFilePath)]);
formdata.append("file", pdfContent, pdfFilePath);

const response = await fetch(`https://api.bibcit.com/api/massivepix/ftom`, {
        method: "POST",
        headers: {           
            'Bibcit-Key': 'YOUR_API_KEY', // replace with your actual API key
        },
        body: formdata,
  });


const markdowncontent = await response.text();
/**
 * The markdowncontent variable now contains the converted Markdown text. You can save it to a file or use it as needed. 
 * In this example, we save it to 'output.md'.
 * Make sure to have the necessary permissions to write to the file system.
 * You can also chain it with massivemark api to further process the markdown content to html, docx or Ragable pdf.
 */
fs.writeFileSync('output.md', markdowncontent);
