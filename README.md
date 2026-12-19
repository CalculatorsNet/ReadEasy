# ReadEasy
Created by CalculatorsNet (Ezra), svaki2103 (Suyash), AaravR10 (Aarav), & blnpop1 (Abhinav)
ReadEasy is a suite of tools to help those with vision or attention disabilities not miss out on information, all while keeping things in a simple and readable interface. We hope you enjoy it!

## Description
ReadEasy is designed to be an all-in-one suite to help many with vision or attention disabilities.
### Features
* Dyslexia
  * Imports the open-dyslexic font from Google Fonts and applies it to the current webpage
  * Slightly increases line and word spacing to allow for easier readability
  * Changes background color to white and text color to black to maintain a contrast 
* ADHD
  * Darkens background leaving only a slim gap to read and look at webpages one section at a time
  * Opacity of the background and the height of the gap can be changed in settings
* Low Vision
  * Scrapes all text from webpages and applies multiplies by a scale factor to increase the text size
  * The scale factor can be changed in settings
* Simplify
  * Extracts the contents of a user's selection on a webpage using tree walker and sends the contents to Gemini, which simplifies the contents so that they are easy to read and understand
* Text to Speech
  * Extracts the contents of the webpage and uses the built in Chrome feature (or possibly an external API) to convert the text into audio that can be heard by individuals unable to see
### Settings
* Users can even modify the...
  * background opacity for ADHD 
  * gap height for ADHD
  * scale factor for Low Vision mode
  * overall extension text scale factor
### Screenshots
Classic Mode:
![Classic Mode](image.png)
Modern Mode:
![Modern Mode](image-1.png)
Settings:
![Settings Page](image-2.png)

## Getting Started
### Dependencies

A browser with Manifest V3 support. Examples include Firefox, Chrome, Chromium, etc.

### Installing (depends on browser)
1. Download this Repository (click Code -> Downlaod ZIP -> Extract the files)
2. For chrome, go to chrome://extensions, select "Developer Mode" 
3. Click Load unpacked, and upload the folder
4. Done! You'll be able to use the extension like any other extension

## License
This project is licensed under the MIT License. See the LICENSE.md file for additional information.
