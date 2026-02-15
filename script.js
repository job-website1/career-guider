// 50+ Jobs
const jobs = [
  { title: "Software Developer", category: "Technology", salary: "₹6-12 LPA", skills: "Coding, Problem Solving", minEducation: "High School" },
  { title: "Web Developer", category: "Technology", salary: "₹5-10 LPA", skills: "HTML, CSS, JavaScript", minEducation: "High School" },
  { title: "Frontend Developer", category: "Technology", salary: "₹5-12 LPA", skills: "HTML, CSS, JavaScript", minEducation: "High School" },
  { title: "Backend Developer", category: "Technology", salary: "₹6-14 LPA", skills: "Node.js, Database", minEducation: "High School" },
  { title: "Full Stack Developer", category: "Technology", salary: "₹8-18 LPA", skills: "Frontend + Backend", minEducation: "High School" },
  { title: "Data Scientist", category: "Technology", salary: "₹8-18 LPA", skills: "Python, Analytics", minEducation: "Undergraduate" },
  { title: "AI Engineer", category: "Technology", salary: "₹10-20 LPA", skills: "Machine Learning, AI", minEducation: "Undergraduate" },
  { title: "Cyber Security Analyst", category: "Technology", salary: "₹7-15 LPA", skills: "Security, Networking", minEducation: "Undergraduate" },
  { title: "Cloud Engineer", category: "Technology", salary: "₹8-16 LPA", skills: "AWS, Azure", minEducation: "Undergraduate" },
  { title: "Mobile App Developer", category: "Technology", salary: "₹6-14 LPA", skills: "Flutter, React Native", minEducation: "High School" },
  { title: "Doctor", category: "Medical", salary: "₹8-25 LPA", skills: "Diagnosis, Patient Care", minEducation: "Postgraduate" },
  { title: "Nurse", category: "Medical", salary: "₹3-6 LPA", skills: "Care, Medical Support", minEducation: "High School" },
  { title: "Teacher", category: "Education", salary: "₹3-8 LPA", skills: "Teaching, Communication", minEducation: "Undergraduate" },
  { title: "Lawyer", category: "Law", salary: "₹5-20 LPA", skills: "Law, Advocacy", minEducation: "Undergraduate" },
  { title: "Accountant", category: "Finance", salary: "₹3-10 LPA", skills: "Accounting, Excel", minEducation: "Undergraduate" },
  { title: "Business Analyst", category: "Business", salary: "₹6-15 LPA", skills: "Analysis, Management", minEducation: "Undergraduate" },
  { title: "Pilot", category: "Aviation", salary: "₹15-40 LPA", skills: "Flying", minEducation: "Undergraduate" },
  { title: "Chef", category: "Hospitality", salary: "₹3-9 LPA", skills: "Cooking", minEducation: "High School" },
  { title: "Photographer", category: "Creative", salary: "₹2-8 LPA", skills: "Photography, Creativity", minEducation: "High School" },
  { title: "Graphic Designer", category: "Creative", salary: "₹3-8 LPA", skills: "Photoshop, Creativity", minEducation: "High School" },
  { title: "Digital Marketer", category: "Business", salary: "₹4-10 LPA", skills: "Marketing, SEO", minEducation: "Undergraduate" },
  { title: "Content Writer", category: "Creative", salary: "₹2-6 LPA", skills: "Writing, Communication", minEducation: "High School" },
  { title: "Mechanical Engineer", category: "Engineering", salary: "₹5-12 LPA", skills: "Design, CAD", minEducation: "Undergraduate" },
  { title: "Civil Engineer", category: "Engineering", salary: "₹5-12 LPA", skills: "Construction, CAD", minEducation: "Undergraduate" },
  { title: "Electrical Engineer", category: "Engineering", salary: "₹5-12 LPA", skills: "Electrical, Design", minEducation: "Undergraduate" },
  { title: "Business Manager", category: "Business", salary: "₹6-20 LPA", skills: "Management, Leadership", minEducation: "Undergraduate" },
  { title: "HR Manager", category: "Business", salary: "₹5-15 LPA", skills: "Communication, Management", minEducation: "Undergraduate" },
  { title: "Animator", category: "Creative", salary: "₹3-8 LPA", skills: "Animation, Creativity", minEducation: "High School" },
  { title: "Interior Designer", category: "Creative", salary: "₹4-12 LPA", skills: "Design, Creativity", minEducation: "High School" },
  { title: "Yoga Instructor", category: "Medical", salary: "₹2-6 LPA", skills: "Fitness, Yoga", minEducation: "High School" },
  { title: "Fitness Trainer", category: "Medical", salary: "₹2-6 LPA", skills: "Fitness, Training", minEducation: "High School" },
  { title: "Journalist", category: "Education", salary: "₹3-8 LPA", skills: "Writing, Research", minEducation: "Undergraduate" },
  { title: "Event Planner", category: "Business", salary: "₹3-10 LPA", skills: "Management, Creativity", minEducation: "High School" },
  { title: "Translator", category: "Education", salary: "₹2-6 LPA", skills: "Languages, Communication", minEducation: "High School" },
  { title: "Social Worker", category: "Education", salary: "₹2-6 LPA", skills: "Helping, Communication", minEducation: "High School" },
  { title: "Researcher", category: "Education", salary: "₹4-12 LPA", skills: "Analysis, Research", minEducation: "Undergraduate" },
  { title: "Banker", category: "Finance", salary: "₹4-15 LPA", skills: "Finance, Communication", minEducation: "Undergraduate" },
  { title: "Stock Trader", category: "Finance", salary: "₹5-20 LPA", skills: "Finance, Analytics", minEducation: "Undergraduate" },
  { title: "Consultant", category: "Business", salary: "₹6-20 LPA", skills: "Management, Analysis", minEducation: "Undergraduate" },
  { title: "UX Designer", category: "Creative", salary: "₹4-12 LPA", skills: "Design, Research", minEducation: "High School" },
  { title: "Interior Architect", category: "Engineering", salary: "₹5-15 LPA", skills: "Design, CAD", minEducation: "Undergraduate" },
  { title: "Robotics Engineer", category: "Technology", salary: "₹8-18 LPA", skills: "Coding, Engineering", minEducation: "Undergraduate" },
  { title: "AI Researcher", category: "Technology", salary: "₹10-25 LPA", skills: "AI, Machine Learning", minEducation: "Postgraduate" },
  { title: "Video Editor", category: "Creative", salary: "₹3-8 LPA", skills: "Editing, Creativity", minEducation: "High School" },
  { title: "Film Director", category: "Creative", salary: "₹5-20 LPA", skills: "Leadership, Creativity", minEducation: "High School" },
  { title: "Sound Engineer", category: "Creative", salary: "₹3-10 LPA", skills: "Audio, Editing", minEducation: "High School" }
];

// Autocomplete lists
const states = ["Maharashtra","Karnataka","Tamil Nadu","Delhi","Kerala","Uttar Pradesh","Gujarat","Rajasthan","West Bengal","Bihar"];
const languages = ["English","Hindi","Kannada","Tamil","Telugu","Malayalam","Gujarati","Bengali","Marathi","Punjabi"];
const skillsList = ["Coding","JavaScript","Python","Problem Solving","Leadership","Management","Communication","Creativity","Photography","Cooking"];
const hobbiesList = ["Football","Cricket","Reading","Music","Traveling","Painting","Gaming","Cooking","Photography"];

// Display jobs
function displayJobs(jobList){
    const container = document.getElementById("jobList");
    container.innerHTML = "";
    jobList.forEach(job=>{
        container.innerHTML += `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p><strong>Category:</strong> ${job.category}</p>
            <p><strong>Salary:</strong> ${job.salary}</p>
            <p><strong>Skills:</strong> ${job.skills}</p>
            ${job.match!==undefined?`<p class="match">Match: ${job.match}%</p>`:""}
        </div>`;
    });
}

// Search and filter
function searchJobs(){
    const input=document.getElementById("searchInput").value.toLowerCase();
    displayJobs(jobs.filter(j=>j.title.toLowerCase().includes(input)));
}
function filterCategory(){
    const cat=document.getElementById("categoryFilter").value;
    if(cat==="All") displayJobs(jobs);
    else displayJobs(jobs.filter(j=>j.category===cat));
}

// Recommend jobs
function recommendJob(){
    const education=document.getElementById("educationLevel").value;
    const skills=document.getElementById("skillsInput").value.toLowerCase().split(',').map(s=>s.trim()).filter(s=>s);
    const hobbies=document.getElementById("hobbiesInput").value.toLowerCase().split(',').map(s=>s.trim()).filter(s=>s);

    const recommended=jobs.map(job=>{
        let skillPoints=0; skills.forEach(s=>{if(job.skills.toLowerCase().includes(s)) skillPoints++;});
        let hobbyPoints=0; hobbies.forEach(h=>{if(job.title.toLowerCase().includes(h)||job.category.toLowerCase().includes(h)) hobbyPoints++;});
        let eduMatch=0;
        if(education && job.minEducation){
            const levels=["Class 1-5","Class 6-8","Class 9-10","High School","Undergraduate","Postgraduate"];
            eduMatch=levels.indexOf(education)>=levels.indexOf(job.minEducation)?1:0;
        } else eduMatch=1;
        let totalPoints=skills.length+hobbies.length+1;
        if(totalPoints===0) totalPoints=1;
        const matchPercent=Math.round((skillPoints+hobbyPoints+eduMatch)/totalPoints*100);
        return {...job, match:matchPercent};
    });

    const finalJobs=recommended.filter(j=>j.match>=0).sort((a,b)=>b.match-a.match);
    displayJobs(finalJobs);
}

// Autocomplete
function autocomplete(inputId, arr){
    const input=document.getElementById(inputId);
    input.addEventListener("input", function(){
        const val=this.value;
        closeAllLists();
        if(!val) return false;
        const lastVal=val.split(',').pop().trim().toLowerCase();
        const list=document.createElement("div");
        list.setAttribute("id", this.id+"-autocomplete-list");
        list.setAttribute("class", "autocomplete-items");
        this.parentNode.appendChild(list);
        arr.forEach(item=>{
            if(item.toLowerCase().startsWith(lastVal) && lastVal.length>0){
                const itemDiv=document.createElement("div");
                itemDiv.innerHTML="<strong>"+item.substr(0,lastVal.length)+"</strong>"+item.substr(lastVal.length);
                itemDiv.addEventListener("click", function(){
                    let parts=val.split(',');
                    parts[parts.length-1]=" "+item;
                    input.value=parts.join(',').trim()+", ";
                    closeAllLists();
                });
                list.appendChild(itemDiv);
            }
        });
    });
    function closeAllLists(){
        const items=document.getElementsByClassName("autocomplete-items");
        for(let i=0;i<items.length;i++) items[i].parentNode.removeChild(items[i]);
    }
    document.addEventListener("click", function(){ closeAllLists(); });
}

// Initialize
autocomplete("stateInput", states);
autocomplete("languageInput", languages);
autocomplete("skillsInput", skillsList);
autocomplete("hobbiesInput", hobbiesList);
displayJobs(jobs);