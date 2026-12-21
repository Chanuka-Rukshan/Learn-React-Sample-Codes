function takeShower() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const shower = true;

            if (shower) {
                console.log('You Take shower');
                resolve('You Took shower');
            } else {
                reject('You didnt take shower');
            }

        }, 2000);
    });
}

function doHomework() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const homework = true;

            if (homework) {
                console.log('You do your homework');
                resolve('You completed your homework');
            } else {
                reject('You didnt do homework');
            }

        });
    }, 1000);
}

function play() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const play = false;

            if (play) {
                console.log('You play what you like');
                resolve('You played what you like');
            } else {
                reject('You didnt play')
            }

        }, 3000);
    });
}

takeShower().then((result) => {
    console.log(result);
    return doHomework();
}).then((result) => {
    console.log(result);
    return play();
}).then((result) => {
    console.log(result);
    console.log('All Done');
}).catch((error) => {
    console.log(error);
});