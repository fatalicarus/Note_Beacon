function updateSemesters() {
    const subject = document.getElementById('subject').value;
    const semesterDropdown = document.getElementById('semester');
    const docsContainer = document.getElementById('documents');
    
    // Clear semester and documents
    semesterDropdown.innerHTML = '<option value="">--Select Semester--</option>';
    docsContainer.innerHTML = '';

    if (subject) {
        let semesters = [];
        
        // Define semesters for each subject
        if (subject === 'Cloud_Computing') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Data_Analytics') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Network_Security') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Web_Technology') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'IT_skills_for_Professionals') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Artificial_Intelligence') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Consumer_Electronics') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Embedded_Systems') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Instrumentation_Engineering   ') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Signal_Processing') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Wireless_Communication') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Mechanical_Engineering') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Renewable_Energy') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Robotics') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Construction_Engineering') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === 'Nanotechnology') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === '') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === '') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === '') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        } else if (subject === '') {
            semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
        }


        // Populate semester dropdown
        semesters.forEach(semester => {
            const option = document.createElement('option');
            option.value = semester;
            option.textContent = semester;
            semesterDropdown.appendChild(option);
        });
    }
}

function updateDocs() {
    const subject = document.getElementById('subject').value;
    const semester = document.getElementById('semester').value;
    const docsContainer = document.getElementById('documents');
    
    // Clear previous documents
    docsContainer.innerHTML = '';

    if (subject && semester) {
        let documents = [];
        
        // Define documents based on subject and semester
        //Subject-1---------------
        if (subject === 'Cloud_Computing' && semester === 'Semester 1') {
            documents = ['doc1.pdf','doc2.pdf','doc3.pdf','doc4.pdf','doc5.pdf'];
        } else if (subject === 'Cloud_Computing' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Cloud_Computing' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Cloud_Computing' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Cloud_Computing' && semester === 'Semester 5') {
            documents = ['module 1.pdf', 'module 2.pdf', 'module 3.pdf', 'module 4.pdf', 'Syllabus.docx'];
        } else if (subject === 'Cloud_Computing' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-2---------------
        else if (subject === 'Data_Analytics' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Data_Analytics' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Data_Analytics' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Data_Analytics' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Data_Analytics' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Data_Analytics' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-3---------------
        else if (subject === 'Network_Security' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Network_Security' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Network_Security' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Network_Security' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Network_Security' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Network_Security' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-4---------------
        else if (subject === 'Web_Technology' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Web_Technology' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Web_Technology' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Web_Technology' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Web_Technology' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Web_Technology' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-5---------------
        else if (subject === 'IT_skills_for_Professionals' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'IT_skills_for_Professionals' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'IT_skills_for_Professionals' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'IT_skills_for_Professionals' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'IT_skills_for_Professionals' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'IT_skills_for_Professionals' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-6---------------
        else if (subject === 'Artificial_Intelligence' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Artificial_Intelligence' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Artificial_Intelligence' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Artificial_Intelligence' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Artificial_Intelligence' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Artificial_Intelligence' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-7---------------
        else if (subject === 'Consumer_Electronics' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Consumer_Electronics' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Consumer_Electronics' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Consumer_Electronics' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Consumer_Electronics' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Consumer_Electronics' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-8---------------
        else if (subject === 'Embedded_Systems' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Embedded_Systems' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Embedded_Systems' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Embedded_Systems' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Embedded_Systems' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Embedded_Systems' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-9---------------
        else if (subject === 'Instrumentation_Engineering' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Instrumentation_Engineering' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Instrumentation_Engineering' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Instrumentation_Engineering' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Instrumentation_Engineering' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Instrumentation_Engineering' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } 
        //Subject-10---------------
        else if (subject === 'Signal_Processing' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Signal_Processing' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Signal_Processing' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Signal_Processing' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Signal_Processing' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Signal_Processing' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-11---------------
        else if (subject === 'Wireless_Communication' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Wireless_Communication' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Wireless_Communication' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Wireless_Communication' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Wireless_Communication' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Wireless_Communication' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-12---------------
        else if (subject === 'Mechanical_Engineering' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Mechanical_Engineering' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Mechanical_Engineering' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Mechanical_Engineering' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Mechanical_Engineering' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Mechanical_Engineering' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-13---------------
        else if (subject === 'Renewable_Energy' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Renewable_Energy' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Renewable_Energy' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Renewable_Energy' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Renewable_Energy' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Renewable_Energy' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-14---------------
        else if (subject === 'Robotics' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Robotics' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Robotics' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Robotics' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Robotics' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Robotics' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-15---------------
        else if (subject === 'Construction_Engineering' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Construction_Engineering' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Construction_Engineering' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Construction_Engineering' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Construction_Engineering' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Construction_Engineering' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-16---------------
        else if (subject === 'Nanotechnology' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Nanotechnology' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Nanotechnology' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Nanotechnology' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Nanotechnology' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === 'Nanotechnology' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-17---------------
        else if (subject === '' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-18---------------
        else if (subject === '' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-19---------------
        else if (subject === '' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        //Subject-20---------------
        else if (subject === '' && semester === 'Semester 1') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 2') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 3') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 4') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 5') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        } else if (subject === '' && semester === 'Semester 6') {
            documents = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf', 'doc4.pdf', 'doc5.pdf'];
        }

        // Populate the document links
        documents.forEach(doc => {
            const listItem = document.createElement('li');
            const link = document.createElement('a');
            link.href = `uploads/${doc}`;
            link.download = doc;
            link.textContent = doc.replace('.pdf', ''); // Display name without extension
            listItem.appendChild(link);
            docsContainer.appendChild(listItem);
        });
    }
}