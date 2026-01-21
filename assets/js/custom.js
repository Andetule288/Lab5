document.addEventListener('DOMContentLoaded', function() {
    // Get the form element
    const contactForm = document.getElementById('contactForm');
    
    // Check if the form exists before adding event listeners
    if (contactForm) {
        // Add input event listeners for real-time validation
        addValidationListeners();
        
        // Add input event listeners for rating sliders
        setupRatingDisplay();
        
        // Add submit event listener
        contactForm.addEventListener('submit', handleFormSubmission);
        
        // Check initial form validity
        checkFormValidity();
    }
});

// Rating slider value display
function setupRatingDisplay() {
    const ratings = [1, 2, 3];
    ratings.forEach(rating => {
        const slider = document.getElementById(`rating${rating}`);
        const valueDisplay = document.getElementById(`rating${rating}-value`);
        
        if (slider && valueDisplay) {
            slider.addEventListener('input', function() {
                valueDisplay.textContent = this.value;
            });
        }
    });
}

// Add validation listeners to all form fields
function addValidationListeners() {
    const fields = ['name', 'surname', 'email', 'phone', 'address', 'rating1', 'rating2', 'rating3'];
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', function() {
                validateField(this);
            });
            
            field.addEventListener('input', function() {
                validateField(this);
                checkFormValidity();
            });
        }
    });
}

// Validate a single field
function validateField(field) {
    let isValid = true;
    let errorMessage = '';
    const fieldId = field.id;
    const feedbackElement = field.closest('.form-group').querySelector('.invalid-feedback');
    
    // Reset validation styles
    field.classList.remove('is-invalid', 'is-valid');
    
    // Check if field is empty
    if (!field.value.trim()) {
        isValid = false;
        errorMessage = 'This field is required';
    } else {
        // Field specific validation
        switch (fieldId) {
            case 'name':
            case 'surname':
                // Only letters validation (allow spaces, hyphens and letters)
                const nameRegex = /^[A-Za-z\s\-]+$/;
                if (!nameRegex.test(field.value.trim())) {
                    isValid = false;
                    errorMessage = 'Only letters, spaces and hyphens are allowed';
                }
                break;
                
            case 'email':
                // Email format validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(field.value.trim())) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                }
                break;
                
            case 'phone':
                // Phone number validation for Lithuanian format
                // Only check if it's a valid format when the field is not empty
                const phoneValue = field.value.trim();
                // Basic validation - at least 8 digits
                const digitsOnly = phoneValue.replace(/\D/g, '');
                if (digitsOnly.length < 8) {
                    isValid = false;
                    errorMessage = 'Phone number must contain at least 8 digits';
                }
                break;
                
            case 'address':
                // Address should have at least 5 characters 
                if (field.value.trim().length < 5) {
                    isValid = false;
                    errorMessage = 'Address must be at least 5 characters long';
                }
                break;
                
            // No specific validation needed for ratings as they have min/max attributes
        }
    }
    
    // Update UI based on validation result
    if (!isValid && feedbackElement) {
        field.classList.add('is-invalid');
        feedbackElement.textContent = errorMessage;
        feedbackElement.style.display = 'block';
    } else if (isValid && feedbackElement) {
        field.classList.add('is-valid');
        feedbackElement.style.display = 'none';
    }
    
    return isValid;
}

// Check overall form validity and enable/disable submit button
function checkFormValidity() {
    const fields = ['name', 'surname', 'email', 'phone', 'address'];
    let isFormValid = true;
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !validateField(field)) {
            isFormValid = false;
        }
    });
    
    // Update submit button state
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.disabled = !isFormValid;
        if (isFormValid) {
            submitBtn.classList.remove('disabled');
        } else {
            submitBtn.classList.add('disabled');
        }
    }
    
    return isFormValid;
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    // Check form validity one more time before submission
    if (!checkFormValidity()) {
        return;
    }
    
    // Collect form data
    const formData = {
        name: document.getElementById('name').value.trim(),
        surname: document.getElementById('surname').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        rating1: parseInt(document.getElementById('rating1').value),
        rating2: parseInt(document.getElementById('rating2').value),
        rating3: parseInt(document.getElementById('rating3').value)
    };
    
    // Print to console
    console.log('Form Data:', formData);
    
    // Display results below form
    displayFormData(formData);
    
    // Show success popup
    showSuccessPopup();
    
    // Reset form (optional)
    // contactForm.reset();
}

// Display form data below the form
function displayFormData(data) {
    const resultsContainer = document.getElementById('formResults');
    const resultsContent = document.getElementById('resultsContent');
    const averageRatingElement = document.getElementById('averageRating');
    
    if (resultsContainer && resultsContent && averageRatingElement) {
        // Show the results container
        resultsContainer.style.display = 'block';
        
        // Clear previous content
        resultsContent.innerHTML = '';
        
        // Add each field value to results
        resultsContent.innerHTML = `
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Surname:</strong> ${data.surname}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone number:</strong> ${data.phone}</p>
            <p><strong>Address:</strong> ${data.address}</p>
            <p><strong>Service rating:</strong> ${data.rating1}/10</p>
            <p><strong>Recommendation likelihood:</strong> ${data.rating2}/10</p>
            <p><strong>Communication rating:</strong> ${data.rating3}/10</p>
        `;
        
        // Calculate average rating
        const average = ((data.rating1 + data.rating2 + data.rating3) / 3).toFixed(1);
        const fullName = `${data.name} ${data.surname}`;
        
        // Set average rating text and color code
        averageRatingElement.textContent = `${fullName}: ${average}`;
        
        // Color code based on average
        if (average <= 4) {
            averageRatingElement.style.color = '#e74c3c'; // Red
        } else if (average <= 7) {
            averageRatingElement.style.color = '#f39c12'; // Orange
        } else {
            averageRatingElement.style.color = '#27ae60'; // Green
        }
        
        averageRatingElement.style.fontWeight = 'bold';
        averageRatingElement.style.fontSize = '1.2rem';
    }
}

// Show success popup notification
function showSuccessPopup() {
    const popup = document.getElementById('successPopup');
    
    if (popup) {
        popup.style.display = 'block';
        popup.classList.add('show');
        
        // Hide after 3 seconds
        setTimeout(() => {
            popup.classList.remove('show');
            setTimeout(() => {
                popup.style.display = 'none';
            }, 300);
        }, 3000);
    }
}