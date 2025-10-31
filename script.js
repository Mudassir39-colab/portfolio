// Wait for the entire page to load before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get references to the NEW buttons and the output display area
    const videoButton = document.getElementById('btn-video');
    const reminderButton = document.getElementById('btn-reminder');
    const emergencyButton = document.getElementById('btn-emergency');
    const outputDisplay = document.getElementById('output-display');

    // Store the content for each button
    const content = {
        video: `
            <h3>Starting Video Call</h3>
            <p>Attempting to open your device's phone or video application to call the saved number...</p>
        `,
        reminder: `
            <h3>Health Medication Reminder</h3>
            <p>Loading your medication schedule, dosage information, and next reminder time...</p>
        `,
        emergency: `
            <h3>Dialing Emergency Services</h3>
            <p style="color: red; font-weight: bold;">Attempting to dial 112 (Universal Emergency Number). If this is not an emergency, please hang up immediately.</p>
        `,
        default: `
            <p class="placeholder">Welcome! Please select an option above to get started.</p>
        `
    };

    // Add click event listener for the "Video" button
    videoButton.addEventListener('click', () => {
        outputDisplay.innerHTML = content.video;
        // This attempts to dial a number.
        // !! IMPORTANT: REPLACE '000-000-0000' WITH YOUR PHONE NUMBER !!
        window.location.href = 'tel: 8291767175'; 
    });

    // Add click event listener for the "Reminder" button
    reminderButton.addEventListener('click', () => {
        outputDisplay.innerHTML = content.reminder;
    });

    // Add click event listener for the "Emergency" button
    emergencyButton.addEventListener('click', () => {
        outputDisplay.innerHTML = content.emergency;
        // This attempts to dial 112, the universal emergency number.
        // This will only work on a device with calling capability.
        window.location.href = 'tel:112';
    });

});