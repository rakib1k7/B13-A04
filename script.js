let interviewList = [];
let rejectedList = [];
let currentStatus = 'all';

let total = document.getElementById('total');
let interview = document.getElementById('interview');
let rejected = document.getElementById('Rejected');

const allCardCount = document.getElementById('All-card-section');
const mainContainer = document.querySelector('main');
const filteredSection = document.getElementById('filtered-section')
const noJobSection = document.getElementById('No-job')
const jobsCount = document.getElementById('jobs-count')
console.log(noJobSection);

const allFilterBtn = document.getElementById('all-filter-btn');
const interviewFilterBtn = document.getElementById('interview-filter-btn');
const rejectedFilterBtn = document.getElementById('rejected-filter-btn');
const interviewSection = document.getElementById('interview-section')
const rejectedSection = document.getElementById('rejected-section')

const deleteBtn = document.getElementById('delete-btn').addEventListener('click', function(){
  allCardCount.classList.add('hidden')
  noJobSection.classList.remove('hidden')
})


function calculateCount (){
    total.innerText = allCardCount.children.length;
    interview.innerText = interviewList.length;
    rejected.innerText = rejectedList.length;
}
calculateCount ()

function toggleStyle(id){
   console.log(id);
  // jobsCount.innerText = calculateCount;

    allFilterBtn.classList.remove('bg-blue-500', 'text-white');
    interviewFilterBtn.classList.remove('bg-blue-500', 'text-white');
    rejectedFilterBtn.classList.remove('bg-blue-500', 'text-white');

    allFilterBtn.classList.add('bg-gray-500', 'text-black');
    interviewFilterBtn.classList.add('bg-gray-500', 'text-black');
    rejectedFilterBtn.classList.remove('bg-gray-500', 'text-black');

    const selected = document.getElementById(id);
    currentStatus = id;
    selected.classList.remove('bg-gray-500', 'text-black');
    selected.classList.add('bg-blue-500', 'text-white')
    console.log(id);
    console.log(selected);

    if(id == 'interview-filter-btn'){
        allCardCount.classList.add('hidden');
        interviewSection.classList.remove('hidden');
         rejectedSection.classList.add('hidden');
         renderInterview()
         jobsCount.innerText = interview.innerText;
         console.log(interview.innerText);
    }

     else if(id == 'rejected-filter-btn'){
        allCardCount.classList.add('hidden');
        interviewSection.classList.add('hidden');
        rejectedSection.classList.remove('hidden');
        renderReject();
        jobsCount.innerText = rejectedList.length;

    }
    else{
      allCardCount.classList.remove('hidden');
      rejectedSection.classList.add('hidden');
      interviewSection.classList.add('hidden');
    }

}

mainContainer.addEventListener('click', function (event) {

    if(event.target.classList.contains('interview-btn')){
    const parentNode = event.target.parentNode.parentNode;
    const companyName = parentNode.querySelector('.company-name').innerText;
    const jobName = parentNode.querySelector('.job-name').innerText;
    const salary = parentNode.querySelector('.salary').innerText;
    const status = parentNode.querySelector('.status').innerText;
    const jobDescription = parentNode.querySelector('.job-description').innerText;
    console.log(companyName, jobName, salary, status, jobDescription);

    const cardInfo = {
        companyName, 
        jobName, 
        salary, 
        status: interview,
        jobDescription
    }

    const jobExist = interviewList.find(item => item.companyName == cardInfo.companyName);
    parentNode.querySelector('.status').innerText = 'interview';
    if(!jobExist){
        interviewList.push(cardInfo);
    }

    rejectedList = rejectedList.filter(item => item.companyName != cardInfo.companyName);
    calculateCount ()
    renderInterview();   
        // renderReject() ;  

      }
      
    else if(event.target.classList.contains('rejected-btn')){
    const parentNode = event.target.parentNode.parentNode;
    const companyName = parentNode.querySelector('.company-name').innerText;
    const jobName = parentNode.querySelector('.job-name').innerText;
    const salary = parentNode.querySelector('.salary').innerText;
    const status = parentNode.querySelector('.status').innerText;
    const jobDescription = parentNode.querySelector('.job-description').innerText;
    console.log(companyName, jobName, salary, status, jobDescription);

    const cardInfo = {
        companyName, 
        jobName, 
        salary, 
        status: rejected,
        jobDescription
    }

    const jobExist = rejectedList.find(item => item.companyName == cardInfo.companyName);
    parentNode.querySelector('.status').innerText = 'rejected';
    if(!jobExist){
        rejectedList.push(cardInfo);
    }
     
    interviewList = interviewList.filter(item => item.companyName != cardInfo.companyName);
    if(currentStatus = 'interview-filter-btn'){
      renderInterview();
    }

    calculateCount ()
    // renderReject();
    // renderInterview() ; 
      }
})

function renderInterview() {
  interviewSection.innerHTML = '';
  console.log(interviewList);
  if(interviewList.length === 0){
    // console.log('inside')
    noJobSection.classList.add('hidden')
    return;
  }

  for (let interview of interviewList) {
    // console.log(interview);

    let div = document.createElement('div');
    div.className = 'border-[#4a8aba] p-3 border-2 flex justify-between gap-5';

    // 
    
   div.innerHTML=      `<div>
                        <div>
                           <h1 class="company-name text-[#002C5C] font-bold text-[20px]">${interview.companyName}</h1>
                           <p class="job-name text-[#64748B]">${interview.jobName}</p>
                        </div>
                        <div>
                          <p class="salary text-[#64748B]">${interview.salary}</p>
                        </div>
                        <div>
                          <button class="status w-30 h-8 text-[14px] font-bold text-blue-300">Applied</button>
                        </div>
                        <div>
                           <p class="job-description text-[#323B49]">${interview.jobDescription}</p>
                        </div>
                        <div>
                            <button class="interview-btn border-green-600 border-2 w-30 h-8 text-green-600 p-1">interview</button>
                        <button class=" rejected-btn border-red-600 border-2 w-30 h-8 text-red-600 p-1">interview</button>
                        </div>
                        </div>
                        <div>
                        <button class="bg-amber-700 ml-3 text-white" >delete</button>
                    </div>`
                

    interviewSection.appendChild(div);
  }
}

function renderReject() {
  rejectedSection.innerHTML = '';
  if(rejectedList.length === 0){
  noJobSection.classList.remove('hidden')
  return;
  }
  console.log(noJobSection)

  for (let reject of rejectedList) {
  // console.log(reject);

    let div = document.createElement('div');
    div.className = 'border-[#4a8aba] p-3 border-2 flex justify-between gap-5';
    
   div.innerHTML=      `<div>
                        <div>
                          <h1 class="company-name text-[#002C5C] font-bold text-[20px]">${reject.companyName}</h1>
                           <p class="job-name text-[#64748B]">${reject.jobName}</p>
                        </div>
                        <div>
                          <p class="salary text-[#64748B]">${reject.salary}</p>
                        </div>
                        <div>
                          <button class="status w-30 h-8 text-[14px] font-bold text-blue-300">Applied</button>
                        </div>
                        <div>
                           <p class="job-description text-[#323B49]">${reject.jobDescription}</p>
                        </div>
                        <div>
                            <button class="interview-btn border-green-600 border-2 w-30 h-8 text-green-600 p-1">interview</button>
                        <button class=" rejected-btn border-red-600 border-2 w-30 h-8 text-red-600 p-1">interview</button>
                        </div>
                        </div>
                        <div>
                        <button class="bg-amber-700 ml-3 text-white" >delete</button>
                    </div>`
                

    rejectedSection.appendChild(div);
  }
}