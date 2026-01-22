const modal = document.getElementById('formModal');
const closeBtn = document.querySelector('.close');
const applicationForm = document.getElementById('applicationForm');
const formTitle = document.getElementById('formTitle');
const messageToast = document.getElementById('messageToast');
const toastMessage = document.getElementById('toastMessage');

const applyButtons = document.querySelectorAll('.apply-btn');
const cards = document.querySelectorAll('.card');


const formTypes = {
    internship: 'Visionary Interns Club',
    project: 'Projex Club',
    job: 'Talents Club',
    startup: 'Startup Incubation'
};

applyButtons.forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.card');
        const formType = card.getAttribute('data-form-type');
        
    
        formTitle.textContent = `Apply for ${formTypes[formType]}`;
        
        
        
        let formTypeInput = document.getElementById('formType');
        if (!formTypeInput) {
            formTypeInput = document.createElement('input');
            formTypeInput.type = 'hidden';
            formTypeInput.id = 'formType';
            formTypeInput.name = 'formType';
            formTypeInput.value = formType;
            applicationForm.appendChild(formTypeInput);
        } else {
            formTypeInput.value = formType;
        }
        
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; 
    });
});


closeBtn.addEventListener('click', closeModal);


window.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeModal();
    }
});


function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; 
  
    applicationForm.reset();
    
    
    const formTypeInput = document.getElementById('formType');
    if (formTypeInput) {
        formTypeInput.remove();
    }
}


let emailJSServiceID = null;
let emailJSTemplateID = null;
let emailJSPublicKey = null;


if (typeof emailjs !== 'undefined') {
    
    console.log('EmailJS loaded successfully');
} else {
    console.warn('EmailJS library not loaded');
}


applicationForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
 
    const formData = new FormData(applicationForm);
    const data = Object.fromEntries(formData.entries());
    
  
    if (!data.fullName || !data.email) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }
    
   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
    }
    
    
    if (data.phone) {
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(data.phone)) {
            showToast('Please enter a valid 10-digit phone number.', 'error');
            return;
        }
    }
    
    
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    try {
        
        const emailSent = await sendEmailWithService(data);
        
        if (emailSent) {
            showToast('Application submitted successfully!', 'success');
            
           
            setTimeout(() => {
                closeModal();
            }, 2000);
        } else {
           
            fallbackToMailto(data);
            showToast('Opening email client. Please send the email manually.', 'success');
        }
        
    } catch (error) {
        console.error('Error:', error);
       
        fallbackToMailto(data);
        showToast('Could not send directly. Opening email client...', 'success');
    } finally {
       
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});


async function sendEmailWithService(data) {
   
    return false;
}


function fallbackToMailto(data) {
  
    let emailBody = `New Application from Elfinity Forms\n\n`;
    emailBody += `Application Type: ${formTypes[data.formType]}\n`;
    emailBody += `Full Name: ${data.fullName}\n`;
    emailBody += `Email: ${data.email}\n`;
    if (data.phone) emailBody += `Phone: ${data.phone}\n`;
    if (data.domain) emailBody += `Domain/Role Interested In: ${data.domain}\n`;
    if (data.description) emailBody += `Description/Message: ${data.description}\n`;
    
    
    const subject = `New Application: ${formTypes[data.formType]} - ${data.fullName}`;
    const mailtoLink = `mailto:nandinihn142@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    
 
    window.location.href = mailtoLink;
}


function showToast(message, type) {
    toastMessage.textContent = message;
    messageToast.className = `toast ${type}`;
    messageToast.style.display = 'block';
    
   
    
    setTimeout(() => {
        messageToast.style.display = 'none';
    }, 3000);
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}


document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function() {
       
        const applyBtn = this.querySelector('.apply-btn');
        if (applyBtn) {
            applyBtn.click();
        }
    });
});


function animateOnScroll() {
    const elements = document.querySelectorAll('.card, .feature, .hero');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.card, .feature, .hero');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    animateOnScroll();
});

window.addEventListener('scroll', animateOnScroll);

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 10) {
            value = value.substring(0, 10);
        }
        
        e.target.value = value;
        
        updatePhoneValidationFeedback(value);
    });
    

    phoneInput.addEventListener('paste', function(e) {
        setTimeout(() => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 10) {
                value = value.substring(0, 10);
            }
            e.target.value = value;
            
            updatePhoneValidationFeedback(value);
        }, 0);
    });
}

function updatePhoneValidationFeedback(phoneValue) {
    if (phoneValue === '') {
        phoneInput.classList.remove('phone-valid', 'phone-invalid');
        return;
    }
    
    if (/^\d{10}$/.test(phoneValue)) {
        phoneInput.classList.remove('phone-invalid');
        phoneInput.classList.add('phone-valid');
    } else {
        phoneInput.classList.remove('phone-valid');
        phoneInput.classList.add('phone-invalid');
    }
}

document.addEventListener('keydown', function(e) {
    
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});


const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
       
        const hamburgers = document.querySelectorAll('.hamburger');
        hamburgers.forEach(hamburger => {
            hamburger.classList.toggle('active');
        });
    });
    
   
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            
            
            const hamburgers = document.querySelectorAll('.hamburger');
            hamburgers.forEach(hamburger => {
                hamburger.classList.remove('active');
            });
        });
    });
   
    document.addEventListener('click', function(event) {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            navLinks.classList.remove('active');
            
            
            const hamburgers = document.querySelectorAll('.hamburger');
            hamburgers.forEach(hamburger => {
                hamburger.classList.remove('active');
            });
        }
    });
}