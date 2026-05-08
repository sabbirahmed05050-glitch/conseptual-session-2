let thrivingList =[];
let strugglingList = [];
let currentStatus = 'all'


let total = document.getElementById("total");
let strugglingCount = document.getElementById("strugglingCount");
let thrivingCount = document.getElementById("thrivingCount");

const allFilterBtn = document.getElementById('all-filter-btn')
const thrivingFilterBtn = document.getElementById('thriving-filter-btn')
const struggFilterBtn = document.getElementById('struggling-filter-btn')

const allCardSection = document.getElementById('allCards')
const mainContainer = document.querySelector('main')
const filterSection = document.getElementById('filtered-section')



function calculateCount(){
total.innerText =allCardSection.children.length
thrivingCount.innerText=thrivingList.length
strugglingCount.innerText = strugglingList.length
}
calculateCount()


function toggleStyle(id){
allFilterBtn.classList.remove('bg-black','text-white')
thrivingFilterBtn.classList.remove('bg-black','text-white')
struggFilterBtn.classList.remove('bg-black','text-white')


allFilterBtn.classList.add('bg-gray-300','text-black')
thrivingFilterBtn.classList.add('bg-gray-300','text-black')
struggFilterBtn.classList.add('bg-gray-300','black')



const selected = document.getElementById(id)
currentStatus = id;


selected.classList.remove('bg-gray-300')
selected.classList.add('bg-black','text-white')

if(id == 'thriving-filter-btn'){
   allCardSection.classList.add('hidden')
   filterSection.classList.remove('hidden')
   renderThriving()
}else if(id=='all-filter-btn'){
   allCardSection.classList.remove('hidden');
   filterSection.classList.add('hidden')
}else if (id=='struggling-filter-btn'){
   allCardSection.classList.add('hidden')
   filterSection.classList.remove('hidden')
   renderStruggling()
}


}

mainContainer.addEventListener('click', function(event){

   



   if(event.target.classList.contains('thrive-btn')){
      const parentNode = event.target.parentNode.parentNode;
   const plantName = parentNode.querySelector('.plantName').innerText
   const latinName = parentNode.querySelector('.latinName').innerText
   const light = parentNode.querySelector('.light').innerText
   const water = parentNode.querySelector('.water').innerText
   const status = parentNode.querySelector('.status').innerText
   const notes = parentNode.querySelector('.notes').innerText


    parentNode.querySelector('.status').innerText ='Thrive'

   const cardInfo ={
    plantName,
    latinName,
    light,
    water,
    status :'Thrive',
    notes

   }
 

 const plantExist =  thrivingList.find(item=> item.plantName == cardInfo.plantName);



 if(!plantExist){
   thrivingList.push(cardInfo)
         }

         strugglingList = strugglingList.filter(item=> item.plantName != cardInfo.plantName)


         if (currentStatus == 'struggling-filter-btn'){
            renderThriving
         }

         calculateCount()


   }

  else if(event.target.classList.contains('strugling-btn')){
      const parentNode = event.target.parentNode.parentNode;
   const plantName = parentNode.querySelector('.plantName').innerText
   const latinName = parentNode.querySelector('.latinName').innerText
   const light = parentNode.querySelector('.light').innerText
   const water = parentNode.querySelector('.water').innerText
   const status = parentNode.querySelector('.status').innerText
   const notes = parentNode.querySelector('.notes').innerText


    parentNode.querySelector('.status').innerText ='Struggle'

   const cardInfo ={
    plantName,
    latinName,
    light,
    water,
    status :'Struggle',
    notes

   }
 

 const plantExist =  strugglingList.find(item=> item.plantName == cardInfo.plantName);



 if(!plantExist){
   strugglingList.push(cardInfo)
         }


thrivingList = thrivingList.filter(item=> item.plantName != cardInfo.plantName)

if (currentStatus == 'thriving-filter-btn'){
   renderStruggling()
}

         calculateCount()
//  renderThriving()
//  renderStruggling()


   }


})


function renderThriving(){
filterSection.innerHTML=''
for(let thrive of thrivingList){
  

   let div = document.createElement('div');
   div.className = 'card flex justify-between border p-7 rounded-[7px] '
   div.innerHTML=`
   
                <!-- mani part 1 -->
                <div class="space-y-6">
                    <!-- part1 -->
                    <div >
                        <p class="plantName text-3xl">${thrive.plantName}</p>
                        <p class="latinName text-2xl">Latin Name</p>
                    </div>
                    <!-- part2 -->
                     <div class="flex gap-3">
                        <p class="light bg-gray-200 px-4 py-2 rounded-2xl">Bright Indicate</p>
                        <p class="water bg-gray-200 px-4 py-2 rounded-2xl">Weekly</p>
                     </div>
                     <!-- part3 -->
                      <div>
                        <p class="status">${thrive.status}</p>
                        <p class="notes">New leaf unfurling by the east window</p>
                      </div>
                      <!-- part4 -->
                       <div class="flex gap-3">
                        <button class="thrive-btn bg-green-200  px-4 py-2 rounded-[6px] font-semibold ">Thriving</button>
                        <button class="strugling-btn bg-red-200 px-4 py-2 rounded-[6px] font-semibold ">Struggling</button>
                       </div>
                
            
                </div>
                <!-- main part 2 -->
                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2 rounded-[6px] font-bold">Delete</button>
                </div>
            
   
   `
   filterSection.appendChild(div)
}
}
function renderStruggling(){
filterSection.innerHTML=''
for(let struggle of strugglingList){
  

   let div = document.createElement('div');
   div.className = 'card flex justify-between border p-7 rounded-[7px] '
   div.innerHTML=`
   
                <!-- mani part 1 -->
                <div class="space-y-6">
                    <!-- part1 -->
                    <div >
                        <p class="plantName text-3xl">${struggle.plantName}</p>
                        <p class="latinName text-2xl">Latin Name</p>
                    </div>
                    <!-- part2 -->
                     <div class="flex gap-3">
                        <p class="light bg-gray-200 px-4 py-2 rounded-2xl">Bright Indicate</p>
                        <p class="water bg-gray-200 px-4 py-2 rounded-2xl">Weekly</p>
                     </div>
                     <!-- part3 -->
                      <div>
                        <p class="status">${struggle.status}</p>
                        <p class="notes">New leaf unfurling by the east window</p>
                      </div>
                      <!-- part4 -->
                       <div class="flex gap-3">
                        <button class="thrive-btn bg-green-200  px-4 py-2 rounded-[6px] font-semibold ">Thriving</button>
                        <button class="strugling-btn bg-red-200 px-4 py-2 rounded-[6px] font-semibold ">Struggling</button>
                       </div>
                
            
                </div>
                <!-- main part 2 -->
                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2 rounded-[6px] font-bold">Delete</button>
                </div>
            
   
   `
   filterSection.appendChild(div)
}
}