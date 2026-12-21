function openFile(callback) {
    setTimeout(() => {
        console.log('File Opened...');
        callback();
    }, 3000);
}

function addSomething() {
    setTimeout(() => {
        console.log('Something Added to the File...');
    }, 3000);
}

function removeSomething() {
    setTimeout(() => {
        console.log('Something Removed from the File...');
    }, 3000);
}

openFile(addSomething);

openFile(removeSomething);
