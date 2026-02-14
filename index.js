const loadLesson = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then(res => res.json())
    .then(data => displayLesson(data.data))
}

const removeActiveClass = () => {
  const lessonBtns = document.querySelectorAll(".lesson-btn");
  lessonBtns.forEach(btn => btn.classList.remove('active'))
}

const manageSpinner = (status) => {
  if (status === true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  }
  else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
}

// function pronounceWord(word) {
//   const utterance = new SpeechSynthesisUtterance(word);
//   utterance.lang = "en-EN"; // English
//   window.speechSynthesis.speak(utterance);
// }

function pronounceWord(word) {
  window.speechSynthesis.cancel(); // আগের speech stop করবে

  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.8;   // speed
  utterance.pitch = 1;  // tone

  window.speechSynthesis.speak(utterance);
}





const loadLessonWord = (id) => {
  manageSpinner(true)
  fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then(res => res.json())
    .then(data => {
      removeActiveClass()
      const activeLessonBtn = document.getElementById(`lesson-btn-${id}`)
      activeLessonBtn.classList.add('active')
      displayLessonWord(data.data)

    })
}

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetail(details.data)
}


const displayWordDetail = (detail) => {
  const wordDetailContainer = document.getElementById("word-detail-container");
  wordDetailContainer.innerHTML = `

        <div>
        <h1 class="font-bangla text-2xl font-bold">${detail.word ? detail.word : 'শব্দ পাওয়া যায়নি'} (<i class="fa-solid fa-microphone-lines"></i>: ${detail.pronunciation ? detail.pronunciation : 'Pronunciation পাওয়া যায়নি'})</h1>
      </div>
      <div>
        <h3 class="text-xl font-medium">Meaning</h3>
        <p class="font-bangla font-medium">${detail.meaning ? detail.meaning : 'অর্থ পাওয়া যায়নি'}</p>
      </div>
      <div>
        <h2 class="text-xl font-medium">Example</h2>
        <p class="text-gray-500">${detail.sentence ? detail.sentence : 'Example পাওয়া যায়নি'}</p>
      </div>
      <div class="space-x-2">
        <h3 class="text-xl font-medium font-bangla mb-2">সমার্থক শব্দ গুলো</h3>
      
         ${detail.synonyms.length > 0
      ? detail.synonyms.map(synonym => `<span class="btn ">${synonym}</span>`).join("")
      : `<span class="btn font-bangla">সমার্থক শব্দ পাওয়া যায়নি </span>`
    }
        
      </div>
  
  `;
  document.getElementById("word_detail").showModal()
  // console.log(detail.synonyms)
}

const displayLessonWord = (words) => {
  const wordContainer = document.getElementById('word-container');
  wordContainer.innerHTML = "";
  if (words.length === 0) {
    wordContainer.innerHTML = `
<div class="col-span-full text-center space-y-5 py-6 md:py-10">
<img class="mx-auto" src="./assets/alert-error.png" alt="">
      <p class="font-bangla text-gray-500 text-xl">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="font-bangla font-bold text-2xl md:text-4xl">নেক্সট Lesson এ যান</h2>
    </div>
`;
  }
  else {
    words.forEach(word => {
      const wordCard = document.createElement('div');
      wordCard.innerHTML = `
     <div class="bg-white shadow-sm text-center rounded-lg px-6  h-full py-10 flex flex-col">
     <div class=" flex-grow text-center space-y-3"> 
     <h2 class="font-bold text-2xl font-bangla">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
      <p class="font-medium">Meaning /Pronounciation</p>
      <h2 class="font-bold text-gray-600 text-xl md:text-2xl font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : 'Pronunciation পাওয়া যায়নি'}"</h2>
     </div>
      
      <div class="flex justify-between mt-auto pt-5 items-center">
        <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF20] hover:bg-[#1A91FF80] cursor-pointer rounded-lg"><i class="fa-solid fa-circle-info"></i></button>
        <button onclick= "pronounceWord('${word.word}', this)" class="speaker-btn btn bg-[#1A91FF20] hover:bg-[#1A91FF80] cursor-pointer  rounded-lg"><i class="fa-solid fa-volume-high"></i></button>
      </div>
    </div>
    `
      wordCard.id = "word-card"
      wordContainer.append(wordCard)
    })
  }
  manageSpinner(false)
}

const displayLesson = (lessons) => {
  // Get the container and empty
  const lessonContainer = document.getElementById('lesson-container');
  lessonContainer.innerHTML = "";
  // Get into every lesson
  lessons.forEach(lesson => {
    // create div element for display every lesson btn
    const btnLesson = document.createElement("div");
    btnLesson.innerHTML = `
    <button id="lesson-btn-${lesson.level_no}" onclick="loadLessonWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i>Lesson -${lesson.level_no}</button>
    `
    // append into container
    lessonContainer.append(btnLesson);
  });
}

loadLesson()

// document.getElementById('search-btn').addEventListener('click', () => {
//   const textInput = document.getElementById("input-text");
//   const searchValue = textInput.value.trim().toLowerCase();
//   const errorMsg = document.getElementById('word-container');
//   // console.log(errorMsg)
//   errorMsg.innerHTML = "";
//   manageSpinner(true)
//   fetch("https://openapi.programming-hero.com/api/words/all")
//     .then(res => res.json())
//     .then(data => {
//       console.log(data.data)
//       const allWords = data.data;
//       const filterWords = allWords.filter(word => {
//         return word.word.toLowerCase().includes(searchValue.toLowerCase())

//       });
//       textInput.value = "";

//       if (filterWords.length === 0) {
//         errorMsg.innerHTML = `
// <div class="col-span-full text-center space-y-5 py-6 md:py-10">
//       <p class="font-bangla text-gray-500 text-xl">কোন শব্দ পাওয়া যায়নি</p>
//       <h2 class="font-bangla font-bold text-2xl md:text-4xl">সঠিক শব্দ Search করুন!</h2>
//     </div>
// `
//       } else {
//         displayLessonWord(filterWords)
//       }
//       // displayLessonWord(data.data)
//     })
//   // console.log(textInput.value)
// })

document.getElementById('search-btn').addEventListener('click', () => {

  const textInput = document.getElementById("input-text");
  const searchValue = textInput.value.trim().toLowerCase();
  const errorMsg = document.getElementById('word-container');


  if (searchValue === "") {
    errorMsg.innerHTML = `
      <div class="col-span-full text-center space-y-5 py-6 md:py-10">
        <p class="font-bangla text-red-500 text-2xl">⚠ কোন অক্ষরের শব্দ শিখতে চান সেই অক্ষর দিয়ে সার্চ করুন !</p>
      </div>
    `;
    return;
  }


  manageSpinner(true);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res => res.json())
    .then(data => {

      const allWords = data.data;

      const filterWords = allWords.filter(word => {
        return word.word.toLowerCase().includes(searchValue);
      });

      textInput.value = "";

      if (filterWords.length === 0) {
        errorMsg.innerHTML = `
          <div class="col-span-full text-center space-y-5 py-6 md:py-10">
            <p class="font-bangla text-gray-500 text-xl">কোন শব্দ পাওয়া যায়নি</p>
            <h2 class="font-bangla font-bold text-2xl md:text-4xl">
              সঠিক শব্দ Search করুন!
            </h2>
          </div>
        `;
      } else {
        displayLessonWord(filterWords);
      }
      manageSpinner(false)
    });
});

