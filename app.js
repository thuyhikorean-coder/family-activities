document.addEventListener('DOMContentLoaded', () => {
    // State
    let userProgress = JSON.parse(localStorage.getItem('familyActivitiesProgress')) || {};
    let currentFilter = 'all';
    let currentActivityId = null;

    // DOM Elements
    const activitiesContainer = document.getElementById('activities-container');
    const completedCountEl = document.getElementById('completed-count');
    const totalCountEl = document.getElementById('total-count');
    const progressBarEl = document.getElementById('progress-bar');
    const progressPercentageEl = document.getElementById('progress-percentage');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Modal Elements
    const modal = document.getElementById('activity-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const dateInput = document.getElementById('activity-date');
    const resultInput = document.getElementById('activity-result');
    const participantCheckboxes = document.querySelectorAll('.participants-list input[type="checkbox"]');
    const btnSave = document.getElementById('btn-save-activity');
    const btnUncheck = document.getElementById('btn-uncheck-activity');

    // Initialize
    let totalActivities = 0;
    activitiesData.forEach(group => {
        totalActivities += group.activities.length;
    });
    totalCountEl.textContent = totalActivities;

    renderActivities();
    updateProgress();

    // Event Listeners
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderActivities();
        });
    });

    closeModalBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    btnSave.addEventListener('click', saveActivity);
    btnUncheck.addEventListener('click', uncheckActivity);

    // Functions
    function renderActivities() {
        activitiesContainer.innerHTML = '';

        activitiesData.forEach(group => {
            // Filter activities in this group
            const filteredActivities = group.activities.filter(act => {
                const isCompleted = userProgress[act.id] !== undefined;
                if (currentFilter === 'completed') return isCompleted;
                if (currentFilter === 'pending') return !isCompleted;
                return true; // 'all'
            });

            if (filteredActivities.length === 0) return;

            // Create group section
            const section = document.createElement('div');
            section.className = 'group-section collapsed'; // Default collapsed for neatness
            
            const header = document.createElement('div');
            header.className = 'group-header';
            header.innerHTML = `
                <h2 class="group-title"><i class="fas fa-star"></i> ${group.group} <span class="group-count">(${filteredActivities.length})</span></h2>
                <i class="fas fa-chevron-down toggle-icon"></i>
            `;
            header.addEventListener('click', () => {
                section.classList.toggle('collapsed');
            });
            section.appendChild(header);

            const content = document.createElement('div');
            content.className = 'group-content';

            const cardsContainer = document.createElement('div');
            cardsContainer.className = 'cards-container';

            filteredActivities.forEach(act => {
                const isCompleted = userProgress[act.id] !== undefined;
                const card = document.createElement('div');
                card.className = `activity-card ${isCompleted ? 'completed' : ''}`;
                card.dataset.id = act.id;
                
                card.innerHTML = `
                    <h3 class="card-title">${act.name}</h3>
                    <p class="card-desc">${act.description}</p>
                    <div class="card-footer">
                        <span class="status-badge">
                            ${isCompleted ? '<i class="fas fa-check-circle"></i> Đã hoàn thành' : '<i class="far fa-circle"></i> Chưa làm'}
                        </span>
                        <span class="action-btn">
                            ${isCompleted ? 'Xem nhật ký <i class="fas fa-arrow-right"></i>' : 'Ghi dấu <i class="fas fa-pen"></i>'}
                        </span>
                    </div>
                `;

                card.addEventListener('click', () => openModal(act, group.group));
                cardsContainer.appendChild(card);
            });

            content.appendChild(cardsContainer);
            section.appendChild(content);
            activitiesContainer.appendChild(section);
        });
    }

    function openModal(activity, groupName) {
        currentActivityId = activity.id;
        modalTitle.textContent = activity.name;
        modalDesc.innerHTML = `<strong>${groupName}</strong><br><br>${activity.description}`;
        
        // Reset form
        dateInput.value = new Date().toISOString().split('T')[0];
        resultInput.value = '';
        participantCheckboxes.forEach(cb => cb.checked = false);

        // Populate if already completed
        const savedData = userProgress[activity.id];
        if (savedData) {
            dateInput.value = savedData.date || '';
            resultInput.value = savedData.result || '';
            if (savedData.participants) {
                participantCheckboxes.forEach(cb => {
                    cb.checked = savedData.participants.includes(cb.value);
                });
            }
            btnSave.innerHTML = 'Cập Nhật Kỷ Niệm 📸';
            btnUncheck.classList.remove('hidden');
        } else {
            btnSave.innerHTML = 'Lưu Kỷ Niệm 📸';
            btnUncheck.classList.add('hidden');
        }

        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
        currentActivityId = null;
    }

    function saveActivity() {
        if (!currentActivityId) return;

        const participants = Array.from(participantCheckboxes)
                                .filter(cb => cb.checked)
                                .map(cb => cb.value);

        userProgress[currentActivityId] = {
            date: dateInput.value,
            participants: participants,
            result: resultInput.value,
            timestamp: new Date().getTime()
        };

        saveData();
        closeModal();
        renderActivities();
        updateProgress();
    }

    function uncheckActivity() {
        if (!currentActivityId) return;
        
        if (confirm('Bạn có chắc chắn muốn hủy đánh dấu hoạt động này?')) {
            delete userProgress[currentActivityId];
            saveData();
            closeModal();
            renderActivities();
            updateProgress();
        }
    }

    function saveData() {
        localStorage.setItem('familyActivitiesProgress', JSON.stringify(userProgress));
    }

    function updateProgress() {
        const completedCount = Object.keys(userProgress).length;
        completedCountEl.textContent = completedCount;
        
        const percentage = totalActivities === 0 ? 0 : Math.round((completedCount / totalActivities) * 100);
        progressPercentageEl.textContent = `${percentage}%`;
        progressBarEl.style.width = `${percentage}%`;
    }
});
