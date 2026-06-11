const INITIAL_COURSES = [
  { id: '1', code: 'MTH101', grade: 'A', credits: 4, semester: 1 },
  { id: '2', code: 'PHY101', grade: 'A', credits: 4, semester: 1 },
  { id: '3', code: 'CHM101', grade: 'A', credits: 4, semester: 1 },
  { id: '4', code: 'GST101', grade: 'B', credits: 2, semester: 1 },
  { id: '5', code: 'BIO101', grade: 'A', credits: 3, semester: 1 },
  { id: '6', code: 'MTH102', grade: 'A', credits: 4, semester: 2 },
  { id: '7', code: 'PHY102', grade: 'B', credits: 4, semester: 2 },
  { id: '8', code: 'CSC102', grade: 'A', credits: 3, semester: 2 },
  { id: '9', code: 'GST102', grade: 'A', credits: 2, semester: 2 },
  { id: '10', code: 'ENG102', grade: 'A', credits: 3, semester: 2 },
  { id: '11', code: 'MTH201', grade: 'A', credits: 4, semester: 3 },
  { id: '12', code: 'CSC201', grade: 'A', credits: 4, semester: 3 },
  { id: '13', code: 'STA202', grade: 'A', credits: 3, semester: 3 },
  { id: '14', code: 'GST201', grade: 'B', credits: 2, semester: 3 },
  { id: '15', code: 'PHY205', grade: 'A', credits: 3, semester: 3 },
  { id: '16', code: 'CSC202', grade: 'A', credits: 4, semester: 4 },
  { id: '17', code: 'CSC204', grade: 'A', credits: 4, semester: 4 },
  { id: '18', code: 'MTH204', grade: 'B', credits: 3, semester: 4 },
  { id: '19', code: 'GST202', grade: 'A', credits: 2, semester: 4 },
  { id: '20', code: 'CSC206', grade: 'A', credits: 4, semester: 4 },
  { id: '21', code: 'CSC301', grade: 'A', credits: 4, semester: 5 },
  { id: '22', code: 'CSC303', grade: 'A', credits: 4, semester: 5 },
  { id: '23', code: 'CSC305', grade: 'B', credits: 3, semester: 5 },
  { id: '24', code: 'CSC307', grade: 'A', credits: 3, semester: 5 },
  { id: '25', code: 'CSC309', grade: 'A', credits: 4, semester: 5 },
  { id: '26', code: 'CSC302', grade: 'A', credits: 4, semester: 6 },
  { id: '27', code: 'CSC304', grade: 'A', credits: 4, semester: 6 },
  { id: '28', code: 'CSC306', grade: 'A', credits: 3, semester: 6 },
  { id: '29', code: 'CSC308', grade: 'A', credits: 3, semester: 6 },
  { id: '30', code: 'CSC312', grade: 'A', credits: 4, semester: 6 },
  { id: '31', code: 'CSC401', grade: 'A', credits: 4, semester: 7 },
  { id: '32', code: 'CSC403', grade: 'A', credits: 4, semester: 7 },
  { id: '33', code: 'CSC499', grade: 'A', credits: 6, semester: 7 },
  { id: '34', code: 'GST401', grade: 'B', credits: 2, semester: 7 }
];

const SCALES = {
  '5.0': {
    max: 5.0,
    grades: { 'A': 5, 'B': 4, 'C': 3, 'D': 2, 'E': 1, 'F': 0 },
    classifications: [
      { name: 'First Class', min: 4.50, max: 5.00 },
      { name: 'Second Class Upper', min: 3.50, max: 4.49 },
      { name: 'Second Class Lower', min: 2.40, max: 3.49 },
      { name: 'Third Class', min: 1.50, max: 2.39 },
      { name: 'Pass', min: 1.00, max: 1.49 },
      { name: 'Fail', min: 0.00, max: 0.99 }
    ],
    percentToGrade: (pct) => {
      if (pct >= 70) return 'A';
      if (pct >= 60) return 'B';
      if (pct >= 50) return 'C';
      if (pct >= 45) return 'D';
      if (pct >= 40) return 'E';
      return 'F';
    }
  },
  '4.0': {
    max: 4.0,
    grades: {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'D-': 0.7,
      'F': 0.0
    },
    classifications: [
      { name: 'First Class (Summa)', min: 3.80, max: 4.00 },
      { name: 'First Class (Magna)', min: 3.60, max: 3.79 },
      { name: 'First Class (Cum Laude)', min: 3.50, max: 3.59 },
      { name: 'Second Class Upper (Merit)', min: 3.00, max: 3.49 },
      { name: 'Second Class Lower', min: 2.00, max: 2.99 },
      { name: 'Third Class / Pass', min: 1.00, max: 1.99 },
      { name: 'Fail', min: 0.00, max: 0.99 }
    ],
    percentToGrade: (pct) => {
      if (pct >= 95) return 'A+';
      if (pct >= 90) return 'A';
      if (pct >= 85) return 'A-';
      if (pct >= 80) return 'B+';
      if (pct >= 75) return 'B';
      if (pct >= 70) return 'B-';
      if (pct >= 65) return 'C+';
      if (pct >= 60) return 'C';
      if (pct >= 55) return 'C-';
      if (pct >= 50) return 'D+';
      if (pct >= 45) return 'D';
      if (pct >= 40) return 'D-';
      return 'F';
    }
  },
  '100': {
    max: 100.0,
    grades: {},
    classifications: [
      { name: 'First Class (Distinction)', min: 75.0, max: 100.0 },
      { name: 'Second Class Upper (Merit)', min: 70.0, max: 74.9 },
      { name: 'Second Class Lower', min: 60.0, max: 69.9 },
      { name: 'Third Class / Pass', min: 50.0, max: 59.9 },
      { name: 'Fail', min: 0.0, max: 49.9 }
    ],
    percentToGrade: (pct) => `${Math.round(pct)}%`
  }
};

let courses = [];
let currentScaleKey = '5.0';
let targetGraduationCredits = 160;
let previousCGPA = 4.71;

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setupEventListeners();
  calculateAll();
  lucide.createIcons();
});

function saveState() {
  localStorage.setItem('aura_courses', JSON.stringify(courses));
  localStorage.setItem('aura_scale', currentScaleKey);
  localStorage.setItem('aura_target_credits', targetGraduationCredits.toString());
}

function loadState() {
  const cachedCourses = localStorage.getItem('aura_courses');
  const cachedScale = localStorage.getItem('aura_scale');
  const cachedTarget = localStorage.getItem('aura_target_credits');

  if (cachedCourses) {
    courses = JSON.parse(cachedCourses);
  } else {
    courses = [...INITIAL_COURSES];
  }

  if (cachedScale) {
    currentScaleKey = cachedScale;
    document.getElementById('grading-scale').value = currentScaleKey;
  }

  if (cachedTarget) {
    targetGraduationCredits = parseInt(cachedTarget);
    document.getElementById('input-target-credits').value = targetGraduationCredits;
  }
}

function setupEventListeners() {
  document.getElementById('grading-scale').addEventListener('change', (e) => {
    currentScaleKey = e.target.value;
    if (currentScaleKey === '5.0') previousCGPA = 4.71;
    else if (currentScaleKey === '4.0') previousCGPA = 3.75;
    else previousCGPA = 76.5;

    const simGpaSlider = document.getElementById('sim-gpa');
    simGpaSlider.max = SCALES[currentScaleKey].max;
    simGpaSlider.value = (SCALES[currentScaleKey].max * 0.9).toFixed(2);
    document.getElementById('sim-gpa-val').innerText = simGpaSlider.value;

    calculateAll();
    saveState();
  });

  document.getElementById('input-target-credits').addEventListener('input', (e) => {
    const val = parseInt(e.target.value) || 120;
    targetGraduationCredits = val;
    calculateAll();
    saveState();
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (confirm('Reset all data? This will clear all courses.')) {
      courses = [];
      calculateAll();
      saveState();
    }
  });

  const tabButtons = document.querySelectorAll('.entry-tabs .tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-mode');
      document.querySelectorAll('.entry-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(mode === 'smart' ? 'panel-smart' : 'panel-manual').classList.add('active');
    });
  });

  document.getElementById('btn-parse-smart').addEventListener('click', parseSmartInput);

  document.getElementById('manual-course-form').addEventListener('submit', (e) => {
    e.preventDefault();
    addManualCourse();
  });

  document.getElementById('semester-filter').addEventListener('change', () => {
    renderCoursesGrid();
  });

  document.getElementById('sim-credits').addEventListener('input', (e) => {
    document.getElementById('sim-credits-val').innerText = e.target.value;
    calculateWhatIf();
  });

  document.getElementById('sim-gpa').addEventListener('input', (e) => {
    document.getElementById('sim-gpa-val').innerText = parseFloat(e.target.value).toFixed(2);
    calculateWhatIf();
  });
}

function calculateAll() {
  const scaleObj = SCALES[currentScaleKey];
  let totalCredits = 0;
  let totalGradePoints = 0;
  let semesterStatsMap = {};

  courses.forEach(course => {
    const credits = parseFloat(course.credits);
    let pts = 0;

    if (currentScaleKey === '100') {
      const rawPct = parseFloat(course.grade) || parseFloat(course.grade.replace('%', '')) || 0;
      pts = rawPct;
      totalGradePoints += pts * credits;
      totalCredits += credits;
    } else {
      const letter = course.grade.toUpperCase().trim();
      if (scaleObj.grades.hasOwnProperty(letter)) {
        pts = scaleObj.grades[letter];
        totalGradePoints += pts * credits;
        totalCredits += credits;
      }
    }

    const sem = course.semester || 1;
    if (!semesterStatsMap[sem]) {
      semesterStatsMap[sem] = { totalCredits: 0, totalWeightedPoints: 0 };
    }
    semesterStatsMap[sem].totalCredits += credits;
    semesterStatsMap[sem].totalWeightedPoints += pts * credits;
  });

  const cgpa = totalCredits > 0 ? (totalGradePoints / totalCredits) : 0.0;
  const delta = cgpa - previousCGPA;
  let deltaText = '--';
  let deltaClass = '';
  if (courses.length > 0) {
    if (delta > 0) {
      deltaText = `+${delta.toFixed(2)}`;
      deltaClass = '';
    } else if (delta < 0) {
      deltaText = `${delta.toFixed(2)}`;
      deltaClass = '';
    } else {
      deltaText = '0.00';
    }
  }

  let honorsClass = 'No Data';
  scaleObj.classifications.forEach(cls => {
    if (cgpa >= cls.min && cgpa <= cls.max) {
      honorsClass = cls.name;
    }
  });

  let standing = 'Standby';
  if (courses.length > 0) {
    if (currentScaleKey === '100') {
      standing = cgpa >= 50.0 ? 'Good Standing' : 'Academic Warning';
    } else {
      standing = cgpa >= 2.0 ? 'Good Standing' : 'Academic Warning';
    }
  }

  updateUI({ cgpa, totalCredits, standing, deltaText, deltaClass, honorsClass, semesterStatsMap });
}

function updateUI(data) {
  const scaleMax = SCALES[currentScaleKey].max;
  const unitLabel = currentScaleKey === '100' ? '%' : '';

  const cgpaString = currentScaleKey === '100' ? `${data.cgpa.toFixed(1)}%` : data.cgpa.toFixed(2);
  document.getElementById('orb-cgpa-val').innerText = cgpaString;
  document.getElementById('orb-class-val').innerText = data.honorsClass;
  document.getElementById('stat-scale-display').innerText = `${scaleMax.toFixed(1)}${unitLabel} Max`;
  document.getElementById('stat-standing-display').innerText = data.standing;

  const deltaElem = document.getElementById('stat-delta-display');
  deltaElem.innerText = data.deltaText;

  document.getElementById('summary-cgpa').innerText = cgpaString;
  document.getElementById('summary-prev-cgpa').innerText = currentScaleKey === '100' ? `${previousCGPA.toFixed(1)}%` : previousCGPA.toFixed(2);

  const changeElem = document.getElementById('summary-cgpa-change');
  changeElem.innerText = data.deltaText;

  document.getElementById('summary-status-class').innerText = data.honorsClass;

  renderMilestones(data.cgpa);

  document.getElementById('credits-current').innerText = data.totalCredits;
  document.getElementById('credits-total').innerText = targetGraduationCredits;

  const progressPct = Math.min(Math.round((data.totalCredits / targetGraduationCredits) * 100), 100);
  document.getElementById('credits-percentage').innerText = `${progressPct}%`;
  document.getElementById('progress-bar-fill').style.width = `${progressPct}%`;

  renderCoursesGrid();
  renderTrendGraph(data.semesterStatsMap);
  renderAIAdvisor(data.cgpa, data.honorsClass);

  const remainingCredits = Math.max(targetGraduationCredits - data.totalCredits, 0);
  document.getElementById('sim-credits').value = remainingCredits;
  document.getElementById('sim-credits').max = Math.max(remainingCredits * 2, 80);
  document.getElementById('sim-credits-val').innerText = remainingCredits;
  calculateWhatIf();
}

function renderMilestones(currentCGPA) {
  const container = document.getElementById('classification-timeline');
  if (!container) return;

  const scale = SCALES[currentScaleKey];
  container.innerHTML = '';

  const milestones = [...scale.classifications].sort((a, b) => b.min - a.min);

  milestones.forEach(m => {
    const isActive = currentCGPA >= m.min && currentCGPA <= m.max;
    const isPercent = currentScaleKey === '100';
    const unit = isPercent ? '%' : '';

    const item = document.createElement('div');
    item.className = `class-item ${isActive ? 'active' : ''}`;
    item.innerHTML = `
      <span>${m.name}</span>
      <span class="class-range">${m.min.toFixed(1)}${unit}+</span>
    `;
    container.appendChild(item);
  });
}

function renderCoursesGrid() {
  const container = document.getElementById('semesters-container');
  if (!container) return;

  const filterSem = document.getElementById('semester-filter').value;
  container.innerHTML = '';

  if (courses.length === 0) {
    container.innerHTML = `<div class="empty-state"><p>No courses added yet. Use the form above to add your courses.</p></div>`;
    return;
  }

  let semestersMap = {};
  courses.forEach(c => {
    const s = c.semester || 1;
    if (!semestersMap[s]) semestersMap[s] = [];
    semestersMap[s].push(c);
  });

  let semesterKeys = Object.keys(semestersMap).sort((a, b) => a - b);
  if (filterSem !== 'all') {
    semesterKeys = semesterKeys.filter(k => k === filterSem);
  }

  if (semesterKeys.length === 0) {
    container.innerHTML = `<div class="empty-state"><p>No courses found for the selected semester.</p></div>`;
    return;
  }

  const scale = SCALES[currentScaleKey];

  semesterKeys.forEach(semKey => {
    const semCourses = semestersMap[semKey];
    let semCredits = 0;
    let semPoints = 0;

    semCourses.forEach(c => {
      const cr = parseFloat(c.credits);
      semCredits += cr;
      if (currentScaleKey === '100') {
        const rawPct = parseFloat(c.grade) || parseFloat(c.grade.replace('%', '')) || 0;
        semPoints += rawPct * cr;
      } else {
        const letter = c.grade.toUpperCase().trim();
        if (scale.grades.hasOwnProperty(letter)) {
          semPoints += scale.grades[letter] * cr;
        }
      }
    });

    const semGpa = semCredits > 0 ? (semPoints / semCredits) : 0;
    const gpaString = currentScaleKey === '100' ? `${semGpa.toFixed(1)}%` : semGpa.toFixed(2);

    const section = document.createElement('div');
    section.className = 'semester-section';

    section.innerHTML = `
      <div class="semester-header">
        <span class="semester-title">Semester ${semKey}</span>
        <span class="semester-stats">${semCredits} credits &middot; <span class="gpa-value">GPA: ${gpaString}</span></span>
      </div>
      <div class="course-grid" id="courses-grid-${semKey}"></div>
    `;

    container.appendChild(section);
    const grid = document.getElementById(`courses-grid-${semKey}`);

    semCourses.forEach(c => {
      const row = document.createElement('div');
      row.className = 'course-row';

      let badgeClass = 'grade-f';
      const gr = c.grade.toUpperCase().trim();
      if (currentScaleKey === '100') {
        const score = parseFloat(gr) || 0;
        if (score >= 75) badgeClass = 'grade-distinction';
        else if (score >= 70) badgeClass = 'grade-merit';
        else if (score >= 60) badgeClass = 'grade-c';
        else if (score >= 50) badgeClass = 'grade-pass';
        else badgeClass = 'grade-f';
      } else {
        if (gr.startsWith('A')) badgeClass = 'grade-a';
        else if (gr.startsWith('B')) badgeClass = 'grade-b';
        else if (gr.startsWith('C')) badgeClass = 'grade-c';
        else if (gr.startsWith('D')) badgeClass = 'grade-d';
        else if (gr.startsWith('E')) badgeClass = 'grade-e';
        else badgeClass = 'grade-f';
      }

      row.innerHTML = `
        <div class="course-info">
          <span class="course-code">${c.code}</span>
          <span class="course-credits">${c.credits} cr</span>
        </div>
        <div class="course-right">
          <span class="grade-badge ${badgeClass}">${gr}</span>
          <button class="delete-btn" onclick="deleteCourse('${c.id}')" title="Remove">
            <i data-lucide="x"></i>
          </button>
        </div>
      `;

      grid.appendChild(row);
    });
  });

  lucide.createIcons();
}

window.deleteCourse = function(id) {
  courses = courses.filter(c => c.id !== id);
  calculateAll();
  saveState();
};

function parseSmartInput() {
  const textInput = document.getElementById('smart-text-input').value;
  if (!textInput.trim()) return;

  const lines = textInput.split('\n');
  let parsedCount = 0;
  const regex = /([A-Za-z0-9\-]+)\s+([A-Za-z0-9%+\-]+)\s+(\d+(?:\.\d+)?)/;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) return;

    const match = trimmed.match(regex);
    if (match) {
      const code = match[1].toUpperCase();
      let grade = match[2];
      const credits = parseFloat(match[3]);

      if (currentScaleKey === '100') {
        if (isNaN(parseFloat(grade))) {
          const l = grade.toUpperCase();
          if (l.startsWith('A')) grade = '80%';
          else if (l.startsWith('B')) grade = '72%';
          else if (l.startsWith('C')) grade = '64%';
          else if (l.startsWith('D')) grade = '54%';
          else grade = '40%';
        } else {
          if (!grade.endsWith('%')) grade = `${grade}%`;
        }
      } else {
        if (!isNaN(parseFloat(grade.replace('%', '')))) {
          const score = parseFloat(grade.replace('%', ''));
          grade = SCALES[currentScaleKey].percentToGrade(score);
        } else {
          grade = grade.toUpperCase();
        }
      }

      let sem = 1;
      const digitsMatch = code.match(/\d+/);
      if (digitsMatch) {
        const levelDigit = parseInt(digitsMatch[0][0]);
        if (levelDigit >= 1 && levelDigit <= 8) {
          const isEvenCourse = parseInt(digitsMatch[0]) % 2 === 0;
          sem = (levelDigit - 1) * 2 + (isEvenCourse ? 2 : 1);
        }
      }
      sem = Math.max(1, Math.min(sem, 8));

      courses.push({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
        code, grade, credits, semester: sem
      });
      parsedCount++;
    }
  });

  document.getElementById('smart-text-input').value = '';
  calculateAll();
  saveState();

  document.getElementById('ai-advisor-message').innerText =
    `Added ${parsedCount} course(s) successfully.`;
}

function addManualCourse() {
  const code = document.getElementById('course-code').value.trim().toUpperCase();
  let gradeInput = document.getElementById('course-grade').value.trim();
  const credits = parseFloat(document.getElementById('course-credits').value);
  const semester = parseInt(document.getElementById('course-semester').value);

  if (!code || !gradeInput || isNaN(credits)) return;

  let grade = gradeInput;
  if (currentScaleKey === '100') {
    if (isNaN(parseFloat(gradeInput))) {
      const l = gradeInput.toUpperCase();
      if (l.startsWith('A')) grade = '80%';
      else if (l.startsWith('B')) grade = '72%';
      else if (l.startsWith('C')) grade = '64%';
      else if (l.startsWith('D')) grade = '54%';
      else grade = '40%';
    } else {
      if (!grade.endsWith('%')) grade = `${grade}%`;
    }
  } else {
    if (!isNaN(parseFloat(gradeInput.replace('%', '')))) {
      const score = parseFloat(gradeInput.replace('%', ''));
      grade = SCALES[currentScaleKey].percentToGrade(score);
    } else {
      grade = grade.toUpperCase();
    }
  }

  courses.push({
    id: Date.now().toString(),
    code, grade, credits, semester
  });

  document.getElementById('course-code').value = '';
  document.getElementById('course-grade').value = '';
  document.getElementById('course-credits').value = '';

  calculateAll();
  saveState();
}

function renderTrendGraph(semesterMap) {
  const svg = document.getElementById('trend-svg');
  const tooltip = document.getElementById('chart-tooltip');
  if (!svg || !tooltip) return;

  svg.innerHTML = '';

  const activeSemesters = Object.keys(semesterMap).map(Number).sort((a, b) => a - b);
  if (activeSemesters.length === 0) {
    svg.innerHTML = '';
    return;
  }

  const w = svg.clientWidth || 500;
  const h = svg.clientHeight || 180;
  const margin = { top: 10, right: 20, bottom: 20, left: 40 };
  const graphW = w - margin.left - margin.right;
  const graphH = h - margin.top - margin.bottom;
  const maxVal = SCALES[currentScaleKey].max;

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `<linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.15"/>
    <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
  </linearGradient>`;
  svg.appendChild(defs);

  let runningPoints = 0;
  let runningCredits = 0;
  let points = [];
  const maxSemToShow = Math.max(...activeSemesters, 4);

  for (let i = 1; i <= maxSemToShow; i++) {
    if (semesterMap[i]) {
      runningPoints += semesterMap[i].totalWeightedPoints;
      runningCredits += semesterMap[i].totalCredits;
    }
    const currentCgpa = runningCredits > 0 ? (runningPoints / runningCredits) : 0;
    points.push({
      semester: i,
      value: currentCgpa,
      hasData: semesterMap[i] !== undefined
    });
  }

  const getX = (sem) => margin.left + ((sem - 1) / (maxSemToShow - 1)) * graphW;
  const getY = (val) => margin.top + graphH - (val / maxVal) * graphH;

  for (let i = 0; i <= 4; i++) {
    const y = margin.top + (i / 4) * graphH;
    const val = maxVal - (i / 4) * maxVal;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', margin.left);
    line.setAttribute('y1', y);
    line.setAttribute('x2', w - margin.right);
    line.setAttribute('y2', y);
    line.setAttribute('stroke', '#e2e4e8');
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', margin.left - 6);
    text.setAttribute('y', y + 4);
    text.setAttribute('text-anchor', 'end');
    text.setAttribute('fill', '#9199a6');
    text.setAttribute('font-size', '11');
    text.textContent = currentScaleKey === '100' ? `${Math.round(val)}%` : val.toFixed(1);
    svg.appendChild(text);
  }

  points.forEach(p => {
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', getX(p.semester));
    text.setAttribute('y', h - 4);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', '#9199a6');
    text.setAttribute('font-size', '11');
    text.textContent = `S${p.semester}`;
    svg.appendChild(text);
  });

  let pathD = '';
  let areaD = '';

  points.forEach((p, idx) => {
    const x = getX(p.semester);
    const y = getY(p.value);
    if (idx === 0) {
      pathD = `M ${x} ${y}`;
      areaD = `M ${x} ${h - margin.bottom} L ${x} ${y}`;
    } else {
      const px = getX(points[idx - 1].semester);
      const py = getY(points[idx - 1].value);
      const cx1 = px + (x - px) / 2;
      const cy1 = py;
      const cx2 = px + (x - px) / 2;
      const cy2 = y;
      pathD += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x} ${y}`;
      areaD += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x} ${y}`;
    }
    if (idx === points.length - 1) {
      areaD += ` L ${x} ${h - margin.bottom} Z`;
    }
  });

  if (points.length > 1) {
    const area = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    area.setAttribute('d', areaD);
    area.setAttribute('fill', 'url(#grad)');
    svg.appendChild(area);
  }

  const linePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  linePath.setAttribute('d', pathD);
  linePath.setAttribute('fill', 'none');
  linePath.setAttribute('stroke', '#3b82f6');
  linePath.setAttribute('stroke-width', '2.5');
  linePath.setAttribute('stroke-linecap', 'round');
  linePath.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(linePath);

  points.forEach(p => {
    if (!p.hasData) return;
    const x = getX(p.semester);
    const y = getY(p.value);

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', x);
    circle.setAttribute('cy', y);
    circle.setAttribute('r', '4');
    circle.setAttribute('fill', '#fff');
    circle.setAttribute('stroke', '#3b82f6');
    circle.setAttribute('stroke-width', '2.5');
    circle.setAttribute('cursor', 'pointer');

    circle.addEventListener('mouseenter', () => {
      const valStr = currentScaleKey === '100' ? `${p.value.toFixed(1)}%` : p.value.toFixed(2);
      tooltip.innerHTML = `Semester ${p.semester}: ${valStr}`;
      tooltip.style.opacity = '1';
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y - 30}px`;
    });

    circle.addEventListener('mouseleave', () => {
      tooltip.style.opacity = '0';
    });

    svg.appendChild(circle);
  });
}

function calculateWhatIf() {
  const currentCGPAVal = document.getElementById('summary-cgpa').innerText;
  const currentCGPA = parseFloat(currentCGPAVal.replace('%', '')) || 0;
  const currentCredits = parseFloat(document.getElementById('credits-current').innerText) || 0;

  const simCredits = parseFloat(document.getElementById('sim-credits').value) || 0;
  const simGPA = parseFloat(document.getElementById('sim-gpa').value) || 0;

  const totalCredits = currentCredits + simCredits;
  let finalCGPA = 0;

  if (totalCredits > 0) {
    finalCGPA = ((currentCGPA * currentCredits) + (simGPA * simCredits)) / totalCredits;
  }

  const finalCgpaStr = currentScaleKey === '100' ? `${finalCGPA.toFixed(1)}%` : finalCGPA.toFixed(2);
  document.getElementById('sim-result-cgpa').innerText = finalCgpaStr;

  let simClass = 'Fail';
  SCALES[currentScaleKey].classifications.forEach(cls => {
    if (finalCGPA >= cls.min && finalCGPA <= cls.max) {
      simClass = cls.name;
    }
  });

  document.getElementById('sim-result-class').innerText = simClass;
}

function renderAIAdvisor(cgpa, honorsClass) {
  const textElem = document.getElementById('ai-advisor-message');
  const targetElem = document.getElementById('ai-target-class');
  const probElem = document.getElementById('ai-probability');
  const reqGpaElem = document.getElementById('ai-required-gpa');

  if (courses.length === 0) {
    textElem.innerText = 'Add courses to get personalized academic advice.';
    targetElem.innerText = 'Standby';
    probElem.innerText = '--';
    reqGpaElem.innerText = '--';
    return;
  }

  const scale = SCALES[currentScaleKey];
  const maxScale = scale.max;

  let currentClassIndex = scale.classifications.findIndex(cls => cgpa >= cls.min && cgpa <= cls.max);
  if (currentClassIndex === -1) currentClassIndex = scale.classifications.length - 1;

  const targetClassIndex = Math.max(0, currentClassIndex);
  const targetClass = scale.classifications[targetClassIndex];

  targetElem.innerText = targetClass.name;

  const creditsDone = parseFloat(document.getElementById('credits-current').innerText) || 0;
  const creditsRemaining = Math.max(targetGraduationCredits - creditsDone, 0);

  let probability = 0;
  let requiredGPA = 0;

  if (cgpa >= targetClass.min) {
    probability = Math.min(Math.round(80 + (cgpa - targetClass.min) * (20 / (targetClass.max - targetClass.min))), 100);
    requiredGPA = targetClass.min;
  } else {
    if (creditsRemaining === 0) {
      probability = 0;
      requiredGPA = targetClass.min;
    } else {
      requiredGPA = (targetClass.min * targetGraduationCredits - cgpa * creditsDone) / creditsRemaining;
      if (requiredGPA > maxScale) {
        probability = 0;
      } else {
        const difficulty = (requiredGPA - cgpa) / (maxScale - cgpa);
        probability = Math.max(Math.round(90 - (difficulty * 80)), 5);
      }
    }
  }

  probElem.innerText = `${isNaN(probability) ? 0 : probability}%`;

  const isPercent = currentScaleKey === '100';
  const unit = isPercent ? '%' : '';
  const formattedReqGpa = requiredGPA <= 0 ? '0.00' : (requiredGPA > maxScale ? '---' : requiredGPA.toFixed(2));

  reqGpaElem.innerText = `${formattedReqGpa}${unit}`;

  let text = '';
  if (cgpa >= scale.classifications[0].min) {
    text = `Excellent performance! You're on track for ${honorsClass}. Keep up this level to maintain your standing.`;
  } else if (probability > 75) {
    text = `You have a ${probability}% chance of achieving ${targetClass.name}. Aim for ${requiredGPA.toFixed(2)}${unit} in remaining courses.`;
  } else if (probability > 30) {
    text = `${targetClass.name} is achievable with focus. Target ${requiredGPA.toFixed(2)}${unit} in your remaining courses.`;
  } else if (requiredGPA > maxScale) {
    text = `${targetClass.name} is mathematically out of reach. Focus on maintaining a strong ${honorsClass} standing.`;
  } else {
    text = `You need ${requiredGPA.toFixed(2)}${unit} in remaining courses to reach ${targetClass.name}. Consider extra academic support.`;
  }

  textElem.innerText = text;
}
