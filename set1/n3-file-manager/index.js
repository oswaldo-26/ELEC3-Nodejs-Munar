// name: lee harvey oswald munar
// section: iv-bsit-b
// activity: n3 - file manager with fs and path
// date: november 28, 2026

// import the file system and path modules
const fs = require("fs");
const path = require("path");

// create the path to the files folder
const filesFolder = path.join(__dirname, "files");

// get the command and filename from the terminal
const command = process.argv[2];
const fileName = process.argv[3];

// create the full path of the selected file
const filePath = path.join(filesFolder, fileName);

// create a new text file with content
if (command === "create") {
    const content = process.argv[4];

    // check if the filename and content were provided
    if (!fileName || !content) {
        console.log("Please provide a filename and content.");
    } else {
        // write the content into the file
        fs.writeFileSync(filePath, content);
        console.log("File created successfully:", fileName);
    }
}

// read the content of an existing text file
else if (command === "read") {
    // check if the file exists
    if (fs.existsSync(filePath)) {
        // get the content of the file
        const content = fs.readFileSync(filePath, "utf8");

        console.log("File content:");
        console.log(content);
    } else {
        console.log("Error: File does not exist.");
    }
}

// update a file by adding new content
else if (command === "update") {
    const newContent = process.argv[4];

    // check if the file exists and new content was provided
    if (fs.existsSync(filePath) && newContent) {
        // add the new content at the end of the file
        fs.appendFileSync(filePath, "\n" + newContent);

        console.log("File updated successfully:", fileName);
    } else {
        console.log("Error: File does not exist or no content was provided.");
    }
}

// delete an existing text file
else if (command === "delete") {
    // check if the file exists
    if (fs.existsSync(filePath)) {
        // remove the selected file
        fs.unlinkSync(filePath);

        console.log("File deleted successfully:", fileName);
    } else {
        console.log("Error: File does not exist.");
    }
}