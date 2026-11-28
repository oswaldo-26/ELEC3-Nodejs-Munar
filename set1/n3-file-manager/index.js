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

// create the file path only when a filename is provided
let filePath = "";

if (fileName) {
    filePath = path.join(filesFolder, fileName);
}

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

// display all files inside the files folder
else if (command === "list") {
    // get all filenames from the files folder
    const fileList = fs.readdirSync(filesFolder);

    // check if the folder is empty
    if (fileList.length === 0) {
        console.log("No files found.");
    } else {
        // display the details of each file
        fileList.forEach((file) => {
            // create the full path of the file
            const currentFilePath = path.join(filesFolder, file);

            // get the filename, extension, and content
            const name = path.basename(currentFilePath);
            const extension = path.extname(currentFilePath);
            const content = fs.readFileSync(currentFilePath, "utf8");

            console.log("--------------------");
            console.log("Full path:", currentFilePath);
            console.log("Filename:", name);
            console.log("Extension:", extension);
            console.log("Content:", content);
        });
    }
}

// display a message for unknown commands
else {
    console.log("Unknown command. Use create, read, update, delete, or list.");
}