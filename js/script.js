// SPECIFICATIONS HIDE OR SHOW CONTENT


const specsBoltsButton = document.getElementById('specsBoltsButton');
const boltspecs = document.getElementById('boltspecs');
const specsNutsButton = document.getElementById('specsNutsButton');
const nutspecs = document.getElementById('nutspecs');
const specsFlangeButton = document.getElementById('specsFlangeButton');
const flangespecs = document.getElementById('flangespecs');

specsBoltsButton.addEventListener ('click', function () {
    if (boltspecs.style.display === 'none' ) {
        boltspecs.style.display = 'block';
    }
    else {boltspecs.style.display = 'none'}
});

specsNutsButton.addEventListener ('click', function () {
    if (nutspecs.style.display === 'none' ) {
        nutspecs.style.display = 'block';
    }
    else {nutspecs.style.display = 'none'}
});


specsFlangeButton.addEventListener ('click', function () {
    if (flangespecs.style.display === 'none' ) {
        flangespecs.style.display = 'block';
    }
    else {flangespecs.style.display = 'none'}
});







// ITEMS INCREMENT AND DECREMENT BUTTON
const BcounterDisplay = document.getElementById('Boltcounter')
const BaddBtn = document.getElementById('BoltaddBtn');
const BminusBtn = document.getElementById('BoltminusBtn');

let Bcount = 0;

BoltaddBtn.addEventListener ('click', function () {
    Bcount +=1;
    BcounterDisplay.textContent = Bcount;

});

BoltminusBtn.addEventListener ('click', function () {
    if (Bcount > 0) {
        Bcount -= 1;
        BcounterDisplay.textContent = Bcount;
    }

});


const NcounterDisplay = document.getElementById('Nutcounter')
const NaddBtn = document.getElementById('NutaddBtn');
const NminusBtn = document.getElementById('NutminusBtn');

let Ncount = 0;

NutaddBtn.addEventListener ('click', function () {
    Ncount +=1;
    NcounterDisplay.textContent = Ncount;
});

NutminusBtn.addEventListener ('click', function () {
    if (Ncount > 0) {
    Ncount -= 1;
    NcounterDisplay.textContent = Ncount;
    }

});

const FcounterDisplay = document.getElementById('Flangecounter')
const FaddBtn = document.getElementById('FlangeaddBtn');
const FminusBtn = document.getElementById('FlangeminusBtn');

let Fcount = 0;

FlangeaddBtn.addEventListener ('click', function () {
    Fcount +=1;
    FcounterDisplay.textContent = Fcount;
});

FlangeminusBtn.addEventListener ('click', function () {
    if (Fcount > 0) {
        Fcount -= 1;
        FcounterDisplay.textContent = Fcount;
    }

});

//Item List


addBolt.addEventListener('click', function () {
    if (Bcount > 0) {
        let existingBolt = document.getElementById('boltItem');
        if (existingBolt) {
            existingBolt.textContent = `M10 x 50 mm Hex Bolt = ${Bcount} pcs`;
        } else {
            const item = document.createElement('p');
            item.id = 'boltItem';
            item.textContent = `M10 x 50 mm Hex Bolt = ${Bcount} pcs`;
            itemList.appendChild(item);
        }
    }
});



addNut.addEventListener('click', function () {
    if (Ncount > 0) {
        let existingNut = document.getElementById('nutItem');
        if (existingNut) {
            existingNut.textContent = `ASTM A194 Grade 2H = ${Ncount} pcs`;
        } else {
            const item = document.createElement('p');
            item.id = 'nutItem';
            item.textContent = `ASTM A194 Grade 2H = ${Ncount} pcs`;
            itemList.appendChild(item);
        }
    }
});


addFlange.addEventListener('click', function () {
    if (Fcount > 0) {
        let existingFlange = document.getElementById('flangeItem');
        if (existingFlange) {
            existingFlange.textContent = `ASME B16.5 Weld Neck = ${Fcount} pcs`;
        } else {
            const item = document.createElement('p');
            item.id = 'flangeItem';
            item.textContent = `ASME B16.5 Weld Neck = ${Fcount} pcs`;
            itemList.appendChild(item);
        }
    }
});





//Regex

// function isValid(name) {

//     const inquiries = /^[a-zA-Z0-9\s!@#();':",.?]+$/;
//     return inquiries.test(name);
// };

// const submit = document.getElementById('submit');
// const invalidMessage = document.getElementById('invalidMessage');
// const textarea = document.getElementById('textarea');

// submit.addEventListener ('click', function () {
//     const textvalue = textarea.value.trim();

//     if (!isValid(textvalue)) {
//         invalidMessage.textContent = 'Special symbols are not allowed.';
//     }
//     else {
//         alert('Thank you for submitting your inquiries. Please check your email for our response within 24hrs.');
//     }
// });

function isValid(name) {
    const inquiries = /^[a-zA-Z0-9\s!@#();':",.?]+$/;
    return inquiries.test(name);
};

const submit = document.getElementById('submit');
const invalidMessage = document.getElementById('invalidMessage');
const invalidName = document.getElementById('invalidName');
const invalidemail = document.getElementById('invalidemail');
const textarea = document.getElementById('textarea');
const Name = document.getElementById('Name');
const email = document.getElementById('email');

submit.addEventListener('click', function () {
    const textvalue = textarea.value.trim();
    const Namevalue = Name.value.trim();
    const emailvalue = email.value.trim();

   
    if (!isValid(Namevalue)) {
        invalidName.textContent = 'Please fill up this form. Only letters, numbers, and selected symbols are allowed.';
        event.preventDefault();
    }
    else if(!isValid(emailvalue)) {
        invalidemail.textContent = 'Please fill up this form. Only letters, numbers, and selected symbols are allowed.';
        event.preventDefault();
    }

    else if (!isValid(textvalue)) {
        invalidMessage.textContent = 'Please fill up this form. Only letters, numbers, and selected symbols are allowed.';
        event.preventDefault();
    }
    else {
        invalidMessage.textContent = '';
        invalidName.textContent = '';
        invalidemail.textContent = '';
        alert('Thank you for submitting your inquiries. Please check your email for our response within 24hrs.');
    }
});

// Reset

const reset = document.getElementById('reset');

// Add an event listener to the reset button to refresh the page
reset.addEventListener('click', function () {
    location.reload(); //referesh the page
});

//Purchase

const purchase = document.getElementById('purchase')

purchase.addEventListener('click', function () {
    let existingNut = document.getElementById('nutItem');
    let existingFlange = document.getElementById('flangeItem');
    let existingBolt = document.getElementById('boltItem');
    if (existingFlange) {
        existingFlange.textContent = '';
    alert('Thank you for your purchase. Please call the number provided to arrange the delivery.');    
    }

    else if (existingNut) {
        existingNut.textContent = '';
    alert('Thank you for your purchase. Please call the number provided to arrange the delivery.');    
    }

    else if (existingBolt) {
        existingBolt.textContent = '';
    alert('Thank you for your purchase. Please call the number provided to arrange the delivery.');    
    }

    else {
        alert('Please add an item to purchase.');
    }
    
});

//Video

const video = document.getElementById('video')


// submit.addEventListener('click', function (event) {
//     event.preventDefault();

//     const textvalue = textarea.value.trim();
//     const Namevalue = Name.value.trim();
//     const emailvalue = email.value.trim();
//     const numbervalue = number.value.trim();

//     if (!isValid(Namevalue)) {
//         invalidName.textContent = 'Only letters, numbers, and select symbols are allowed.';
//         return;
//     }
//     if (!isValid(emailvalue)) {
//         invalidemail.textContent = 'Only letters, numbers, and select symbols are allowed.';
//         return;
//     }
//     if (!isValid(numbervalue)) {
//         invalidnumber.textContent = 'Only letters, numbers, and select symbols are allowed.';
//         return;
//     }
//     if (!isValid(textvalue)) {
//         invalidMessage.textContent = 'Only letters, numbers, and select symbols are allowed.';
//         return;
//     }

//     //  All fields passed
//     invalidName.textContent = '';
//     invalidemail.textContent = '';
//     invalidnumber.textContent = '';
//     invalidMessage.textContent = '';
//     alert('Thank you for submitting your inquiries. Please check your email for our response within 24hrs.');
// });



// function checkTextarea() {
//     const textarea = document.getElementById("userMessage");
//     const value = textarea.value.trim(); // Removes leading/trailing whitespace

//     if (value === "") {
//         alert("Please fill out the textarea.");
//     } else {
//         alert("Thank you! Your message was received.");
//     }
// }





//SUBMIT BUTTON MESSAGE

// const submit = document.getElementById('submit');

// submit.addEventListener('click', function () {
//     alert('Thank you for submitting your inquiries. Please check your email for our response within 24hrs.');
// });




















// References _________________________________________________

//From Instructor
// const menu = document.getElementById('menu');
// const menuButton = document.getElementById('menuButton');
// const alertButton = document.getElementById('alertButton');
// const counterDisplay = document.getElementById('counter');
// const incrementButton = document.getElementById('incrementButton');
// const decrementButton = document.getElementById('decrementButton');
// const resetButton = document.getElementById('resetButton');
// const usernameInput = document.getElementById('username');
// const greetButton = document.getElementById('greetButton');
// const greetingMessage = document.getElementById('greetingMessage');

// //Toggle the menu visibility when the menu button is clicked
// menuButton.addEventListener('click', function () {
//     if (menu.style.display === 'none') {
//         menu.style.display = 'block';
//     }
//     else {
//         menu.style.display = 'none'
//     }
// });

// // Display an alert when the alert button is clicked
// alertButton.addEventListener('click', function () {
//     alert('Hello! This is an alert message.');
// });

// // initialize counter
// let count = 0;

// // increment the counter and update the display when the button is clicked
// incrementButton.addEventListener ('click', function () {
//     count +=1; //increment the counter by 1
//     counterDisplay.textContent = count; //update the counter display
// });
// // decrement the counter and update the display when the button is clicked
// decrementButton.addEventListener ('click', function () {
//     count -=1 //decrement the counter by 1
//     counterDisplay.textContent = count; //update the counter display
// });

// // Add an event listener to the reset button to refresh the page
// resetButton.addEventListener('click', function () {
//     location.reload(); //referesh the page
// });

// function isValidName(name) {
//     const namePattern = /^[a-zA-Z\s]+$/; //Regular expression to allow only letters and spaces
//     return namePattern.test(name);
// }

// // Add an event listener to the button
// greetButton.addEventListener('click', function () {
//     //Get the value of the input
//     const username = usernameInput.value.trim();


// //Check if the input is not empty and is valid
// if (username === '') {
//     greetingMessage.textContent = 'Please enter your name.';
// }
// else if (!isValidName(username)) {
//     greetingMessage.textContent = 'Invalid input. Please use only letters';
// }
// else {
//     //Set the greeting message
//     greetingMessage.textContent = `Hello, ${username}!`;
// }

// });






// Research ***********************************************************
// function toggleBySelector(buttonSelector, targetSelector) {
//   const button = document.querySelector(buttonSelector);
//   const target = document.querySelector(targetSelector);

//   if (button && target) {
//     button.addEventListener('click', () => {
//       const current = window.getComputedStyle(target).display;
//       target.style.display = (current === 'none') ? 'block' : 'none';
//     });
//   }
// }

// toggleBySelector('#specsBoltsButton', '#boltspecs');
// toggleBySelector('#specsNutsButton', '#nutspecs');
// toggleBySelector('#specsFlangeButton', '#flangespecs');