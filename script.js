let allStudents = [];
let allCourses = [];

function setupCourses() {
    allCourses = [
        // ========== DARI LANGUAGE (Grades 1-12) ==========
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 1",
            description: "Learning Dari alphabet, basic reading, and simple words.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 2",
            description: "Building reading skills, writing sentences, and basic grammar.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 3",
            description: "Reading stories, writing paragraphs, and learning poems.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 4",
            description: "Advanced reading, essay writing, and Dari literature.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 5",
            description: "Grammar, composition, and famous Afghan writers.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 6",
            description: "Advanced Dari literature and poetry analysis.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 7",
            description: "Advanced Dari grammar and composition.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 8",
            description: "Classical Dari poetry and prose.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 9",
            description: "Rumi, Hafiz, and Afghan poets.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 10",
            description: "Literary criticism and advanced writing.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 11",
            description: "Dari linguistics and dialects.",
            image: ""
        },
        {
            name: "Dari Language",
            instructor: "Ms. Sharifa Rahimi",
            grade: "Grade 12",
            description: "Research paper and literary analysis.",
            image: ""
        },

        // ========== ENGLISH (Grades 4-12 only) ==========
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 4",
            description: "Basic English grammar, simple sentences, and vocabulary.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 5",
            description: "Reading short stories, writing paragraphs, and speaking practice.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 6",
            description: "Reading comprehension, essays, and basic conversation.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 7",
            description: "Reading comprehension and paragraph writing.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 8",
            description: "Grammar, essays, and literature basics.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 9",
            description: "Novel study and creative writing.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 10",
            description: "Shakespeare and classical literature.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 11",
            description: "American and British literature.",
            image: ""
        },
        {
            name: "English",
            instructor: "Ms. Somaya Karimi",
            grade: "Grade 12",
            description: "Advanced writing and literary analysis.",
            image: ""
        },

        // ========== MATHEMATICS (Grades 1-12) ==========
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 1",
            description: "Numbers, counting, addition, and subtraction.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 2",
            description: "Multiplication, division, and word problems.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 3",
            description: "Fractions, decimals, and basic geometry.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 4",
            description: "Advanced multiplication, division, and measurements.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 5",
            description: "Percentages, ratios, and basic algebra.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 6",
            description: "Pre-algebra, geometry, and problem solving.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 7",
            description: "Introduction to algebra and geometry.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 8",
            description: "Linear equations, functions, and advanced geometry.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 9",
            description: "Algebra I and coordinate geometry.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 10",
            description: "Geometry and trigonometry basics.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 11",
            description: "Algebra II and advanced functions.",
            image: ""
        },
        {
            name: "Mathematics",
            instructor: "Mrs. Farzana Haidari",
            grade: "Grade 12",
            description: "Pre-calculus and statistics.",
            image: ""
        },

        // ========== COMPUTER SCIENCE (Grades 4-12 only) ==========
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 4",
            description: "Introduction to computers, keyboarding, and mouse skills.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 5",
            description: "Basic computer parts, typing practice, and drawing software.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 6",
            description: "Microsoft Word basics and internet safety.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 7",
            description: "Introduction to computers and typing.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 8",
            description: "Microsoft Office and basic internet.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 9",
            description: "Introduction to programming concepts.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 10",
            description: "HTML and CSS basics.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 11",
            description: "JavaScript and web development.",
            image: ""
        },
        {
            name: "Computer Science",
            instructor: "Ms. Laila Ahmadi",
            grade: "Grade 12",
            description: "Python programming and databases.",
            image: ""
        },

        // ========== PHYSICS (Grades 4-12 only) ==========
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 4",
            description: "Introduction to basic physics: motion, light, and sound.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 5",
            description: "Simple machines, forces, and energy basics.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 6",
            description: "Electricity basics, magnets, and circuits.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 7",
            description: "Introduction to basic physics concepts.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 8",
            description: "Motion, forces, and simple machines.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 9",
            description: "Mechanics and energy.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 10",
            description: "Waves, sound, and light.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 11",
            description: "Electricity and magnetism.",
            image: ""
        },
        {
            name: "Physics",
            instructor: "Dr. Mariam Noori",
            grade: "Grade 12",
            description: "Modern physics, nuclear physics, and experiments.",
            image: ""
        },

        // ========== ISLAMIC STUDIES (Grades 1-12) ==========
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 1",
            description: "Learning basic Islamic etiquettes and Duas.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 2",
            description: "Stories of Prophets and basic Quran reading.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 3",
            description: "Learning Namaz and Islamic values.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 4",
            description: "Quran recitation and Islamic history.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 5",
            description: "Understanding Hadith and Fiqh basics.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 6",
            description: "Advanced Quran studies and Seerah.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 7",
            description: "Tafseer and Islamic jurisprudence.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 8",
            description: "Islamic ethics and morality.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 9",
            description: "Advanced Islamic history and scholars.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 10",
            description: "Comparative religion and Islamic law.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 11",
            description: "Islamic philosophy and theology.",
            image: ""
        },
        {
            name: "Islamic Studies",
            instructor: "Ms. Fatima Hussaini",
            grade: "Grade 12",
            description: "Contemporary Islamic issues and leadership.",
            image: ""
        },

        // ========== ART (Grades 1-12) ==========
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 1",
            description: "Drawing, coloring, and basic crafts.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 2",
            description: "Painting and creative projects.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 3",
            description: "Islamic geometric patterns and calligraphy.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 4",
            description: "Drawing landscapes and portraits.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 5",
            description: "Mixed media and advanced techniques.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 6",
            description: "Art history and cultural projects.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 7",
            description: "Sketching and shading techniques.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 8",
            description: "Watercolor and acrylic painting.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 9",
            description: "Digital art and design basics.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 10",
            description: "Portfolio development and advanced projects.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 11",
            description: "Graphic design and illustration.",
            image: ""
        },
        {
            name: "Art",
            instructor: "Ms. Mariam Sultani",
            grade: "Grade 12",
            description: "Advanced art portfolio and career preparation.",
            image: ""
        }
    ];
}

function handleEnrollment() {
    let form = document.getElementById('enrollment-form');
    if (!form) return;
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let name = document.getElementById('student-name').value;
        let age = document.getElementById('student-age').value;
        let grade = document.getElementById('student-grade').value;
        
        if (name === "" || age === "" || grade === "") {
            showErrorMessage("Please fill out all fields!");
            return;
        }
        
        if (age < 5 || age > 18) {
            showErrorMessage("Age must be between 5 and 18");
            return;
        }
        
        let newStudent = {
            id: Date.now(),
            fullName: name,
            studentAge: parseInt(age),
            studentGrade: grade,
            enrolledOn: new Date().toLocaleDateString()
        };
        
        allStudents.push(newStudent);
        
        let msgDiv = document.getElementById('welcome-message');
        msgDiv.innerHTML = `<div class="welcome-message">✨ Welcome ${name} to Rabia Balkhi Girls High School! ✨</div>`;
        
        form.reset();
        showStudentList();
        
        setTimeout(function() {
            msgDiv.innerHTML = '';
        }, 3000);
        
        console.log("New student enrolled: " + name);
    });
}

function showStudentList() {
    let listDiv = document.getElementById('students-list');
    if (!listDiv) return;
    
    if (allStudents.length === 0) {
        listDiv.innerHTML = '<p class="empty-message">No students enrolled yet. Fill out the form above.</p>';
        return;
    }
    
    let html = '';
    for (let i = 0; i < allStudents.length; i++) {
        let s = allStudents[i];
        html += `
            <div class="student-item">
                <strong>${s.fullName}</strong>
                <span>Age: ${s.studentAge}</span>
                <span>Grade: ${s.studentGrade}</span>
                <small>${s.enrolledOn}</small>
            </div>
        `;
    }
    listDiv.innerHTML = html;
}

function showErrorMessage(msg) {
    let msgDiv = document.getElementById('welcome-message');
    msgDiv.innerHTML = `<div class="error-message">${msg}</div>`;
    setTimeout(function() {
        msgDiv.innerHTML = '';
    }, 2500);
}

function setupProfilePage() {
    let currentStudent = {
        fullName: "Hasiba Nasiri",
        age: 17,
        grade: "Grade 11",
        email: "hasiba.nasiri@rabiabalkhi.edu.af",
        phone: "+93 78 123 4567",
        currentStatus: "Active"
    };
    
    let nameSpan = document.getElementById('student-name-display');
    let ageSpan = document.getElementById('student-age-display');
    let gradeSpan = document.getElementById('student-grade-display');
    let statusSpan = document.getElementById('status-badge');
    
    if (nameSpan) nameSpan.textContent = currentStudent.fullName;
    if (ageSpan) ageSpan.textContent = currentStudent.age;
    if (gradeSpan) gradeSpan.textContent = currentStudent.grade;
    if (statusSpan) statusSpan.textContent = currentStudent.currentStatus;
    
    let emailBtn = document.getElementById('show-email-btn');
    let phoneBtn = document.getElementById('show-phone-btn');
    let hideBtn = document.getElementById('hide-contact-btn');
    let contactDiv = document.getElementById('contact-info');
    
    if (emailBtn) {
        emailBtn.addEventListener('click', function() {
            contactDiv.innerHTML = `<p><strong>Email:</strong> ${currentStudent.email}</p>`;
        });
    }
    
    if (phoneBtn) {
        phoneBtn.addEventListener('click', function() {
            contactDiv.innerHTML = `<p><strong>Phone:</strong> ${currentStudent.phone}</p>`;
        });
    }
    
    if (hideBtn) {
        hideBtn.addEventListener('click', function() {
            contactDiv.innerHTML = '<p>Contact info hidden. Click a button to show.</p>';
        });
    }
    
    let updateBtn = document.getElementById('update-status-btn');
    let statusSelect = document.getElementById('new-status');
    
    if (updateBtn && statusSelect) {
        updateBtn.addEventListener('click', function() {
            let newStatus = statusSelect.value;
            if (statusSpan) {
                statusSpan.textContent = newStatus;
                statusSpan.className = 'status-badge ' + newStatus.toLowerCase().replace(' ', '-');
                console.log("Status changed to: " + newStatus);
                
                let panel = document.querySelector('.status-update-panel');
                let temp = document.createElement('div');
                temp.className = 'welcome-message';
                temp.style.marginTop = '10px';
                temp.style.padding = '5px';
                temp.textContent = "✓ Status updated to " + newStatus;
                panel.appendChild(temp);
                setTimeout(function() { temp.remove(); }, 2000);
            }
        });
    }
}

function setupCoursesPage() {
    setupCourses();
    renderAllCourses(allCourses);
    setupAddCourseForm();
    setupFilterButtons();
    
    let closeBtn = document.getElementById('close-details');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            document.getElementById('course-details').classList.add('hidden');
        });
    }
}

function renderAllCourses(coursesToShow) {
    let grid = document.getElementById('courses-grid');
    if (!grid) return;
    
    if (coursesToShow.length === 0) {
        grid.innerHTML = '<p style="text-align:center;">No courses added yet. Use the form above.</p>';
        return;
    }
    
    let html = '';
    for (let i = 0; i < coursesToShow.length; i++) {
        let c = coursesToShow[i];
        let imgUrl = c.image;
        if (imgUrl === "") {
            imgUrl = "https://via.placeholder.com/400x180?text=Course+Image";
        }
        
        html += `
            <div class="course-card" data-course-id="${i}">
                <img src="${imgUrl}" alt="${c.name}" class="course-image" onerror="this.src='https://via.placeholder.com/400x180?text=No+Image'">
                <div class="course-content">
                    <h3 class="course-title">${escapeHTML(c.name)}</h3>
                    <p class="course-instructor">👩‍🏫 ${escapeHTML(c.instructor)}</p>
                    <span class="course-grade">${c.grade}</span>
                    <p class="course-description">${escapeHTML(c.description.substring(0, 80))}${c.description.length > 80 ? '...' : ''}</p>
                    <button class="btn btn-small view-details-btn" 
                        data-name="${escapeHTML(c.name)}"
                        data-instructor="${escapeHTML(c.instructor)}"
                        data-grade="${c.grade}"
                        data-description="${escapeHTML(c.description)}">
                        View Details
                    </button>
                </div>
            </div>
        `;
    }
    grid.innerHTML = html;
    
    let allDetailBtns = document.querySelectorAll('.view-details-btn');
    for (let btn of allDetailBtns) {
        btn.addEventListener('click', function() {
            let name = this.getAttribute('data-name');
            let instructor = this.getAttribute('data-instructor');
            let grade = this.getAttribute('data-grade');
            let description = this.getAttribute('data-description');
            
            let detailsDiv = document.getElementById('details-content');
            detailsDiv.innerHTML = `
                <p><strong>Course:</strong> ${name}</p>
                <p><strong>Instructor:</strong> ${instructor}</p>
                <p><strong>Grade Level:</strong> ${grade}</p>
                <p><strong>Description:</strong> ${description}</p>
            `;
            document.getElementById('course-details').classList.remove('hidden');
        });
    }
}

function setupAddCourseForm() {
    let form = document.getElementById('new-course-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let name = document.getElementById('course-name').value;
        let instructor = document.getElementById('course-instructor').value;
        let grade = document.getElementById('course-grade').value;
        let image = document.getElementById('course-image').value;
        let description = document.getElementById('course-description').value;
        
        if (name === "" || instructor === "" || description === "") {
            alert("Please fill out name, instructor, and description");
            return;
        }
        
        let newCourse = {
            name: name,
            instructor: instructor,
            grade: grade,
            image: image,
            description: description
        };
        
        allCourses.push(newCourse);
        renderAllCourses(allCourses);
        form.reset();
        alert("Course added successfully!");
        console.log("Added new course: " + name);
    });
}

function setupFilterButtons() {
    let filters = document.querySelectorAll('.filter-btn');
    for (let btn of filters) {
        btn.addEventListener('click', function() {
            for (let b of filters) {
                b.classList.remove('active');
            }
            this.classList.add('active');
            
            let filterValue = this.getAttribute('data-filter');
            
            if (filterValue === 'all') {
                renderAllCourses(allCourses);
            } else {
                let filtered = [];
                for (let c of allCourses) {
                    if (c.grade === filterValue) {
                        filtered.push(c);
                    }
                }
                renderAllCourses(filtered);
            }
        });
    }
}

function setupContactPage() {
    let form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let name = document.getElementById('contact-name').value;
        let email = document.getElementById('contact-email').value;
        let message = document.getElementById('contact-message').value;
        
        if (name === "" || email === "" || message === "") {
            alert("Please fill out all fields before sending.");
            return;
        }
        
        if (!email.includes('@')) {
            alert("Please enter a valid email address with @");
            return;
        }
        
        alert("✓ Thank you " + name + "! Your message has been sent to Rabia Balkhi Girls High School. We'll reply to " + email);
        
        form.reset();
    });
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log("School Portal Loaded");
    handleEnrollment();
    setupProfilePage();
    setupCoursesPage();
    setupContactPage();
});