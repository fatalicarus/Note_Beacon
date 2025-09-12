function updateSubjects()
        {
            const course = document.getElementById('course').value;
            const semester = document.getElementById('semester').value;
            const subjectDropdown = document.getElementById('subject');
            const docsContainer = document.getElementById('documents');
            // Clear subjects and documents
            subjectDropdown.innerHTML = '<option value="">--Select Subject--</option>';
            docsContainer.innerHTML = '';

            if (course && semester) {
                let subjects = [];
                // Define subjects based on course and semester
                if (course === 'bca') {
                    if (semester === '1') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11'];
                    } else if (semester === '2') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11'];
                    } else if (semester === '3') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11'];
                    } else if (semester === '4') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11'];
                    } else if (semester === '5') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11'];
                    } else if (semester === '6') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11'];
                    }
                } else if (course === 'btech_cse' || course === 'btech_ece') {
                    if (semester === '1') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    } else if (semester === '2') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    } else if (semester === '3') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    } else if (semester === '4') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    } else if (semester === '5') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    } else if (semester === '6') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    } else if (semester === '7') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    } else if (semester === '8') {
                        subjects = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6', 'Subject 7', 'Subject 8', 'Subject 9', 'Subject 10', 'Subject 11', 'Subject 12', 'Subject 13', 'Subject 14', 'Subject 15', 'Subject 16'];
                    }
                }
                // Populate subject dropdown
                subjects.forEach(subject => {
                    const option = document.createElement('option');
                    option.value = subject;
                    option.textContent = subject;
                    subjectDropdown.appendChild(option);
                });
            }
        }
        function updateDocs()
        {
            const course = document.getElementById('course').value;
            const semester = document.getElementById('semester').value;
            const subject = document.getElementById('subject').value;
            const docsContainer = document.getElementById('documents');
            // Clear previous documents
            docsContainer.innerHTML = '';

            if (course && semester && subject) {
                let documents = [];
                // Define documents based on course, semester, and subject
                //----------BCA---semeseter 1 ----------------------------------
                if (course === 'bca' && semester === '1' && subject === 'Subject 1') {
                    documents = [
                        'uploads/doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '1' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                //----------BCA---semeseter 2 ----------------------------------
                if (course === 'bca' && semester === '2' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '2' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                //----------BCA-----semeseter 3 ----------------------------------
                if (course === 'bca' && semester === '3' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '3' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                //----------BCA-----semeseter 4 ----------------------------------
                if (course === 'bca' && semester === '4' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '4' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                //----------BCA----semeseter 5 ----------------------------------
                if (course === 'bca' && semester === '5' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '5' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                //----------BCA------semeseter 6 ----------------------------------
                if (course === 'bca' && semester === '6' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'bca' && semester === '6' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-cse sem 1 ---------------------------------
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '1' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                
                //-------------------btech-cse sem 2 ---------------------------------
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '2' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-cse sem 3 ---------------------------------
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '3' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                //-------------------btech-cse sem 4 ---------------------------------
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '4' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-cse sem 5 ---------------------------------
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '5' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-cse sem 6 ---------------------------------
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '6' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-cse sem 7 ---------------------------------
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '7' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-cse sem 8 ---------------------------------
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_cse' && semester === '8' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                ////-------------------------
                //----------------------------
                //---------------------------
                //-------------------btech-ece sem 1 ---------------------------------
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '1' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                
                //-------------------btech-ece sem 2 ---------------------------------
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '2' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-ece sem 3 ---------------------------------
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '3' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                //-------------------btech-ece sem 4 ---------------------------------
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '4' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-ece sem 5 ---------------------------------
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '5' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-ece sem 6 ---------------------------------
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '6' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-ece sem 7 ---------------------------------
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 15') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '7' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }

                //-------------------btech-ece sem 8 ---------------------------------
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 1') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 2') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 3') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 4') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 5') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 6') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 7') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 8') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 9') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 10') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 11') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 12') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 13') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 14') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 15') {
                    documents = [
                        '"C:\Users\cheta\Desktop\Sap_Report.pdf"',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
                }
                else if (course === 'btech_ece' && semester === '8' && subject === 'Subject 16') {
                    documents = [
                        'doc1.pdf',
                        'doc2.pdf',
                        'doc3.pdf',
                        'doc4.pdf',
                        'doc5.pdf'
                    ];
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
