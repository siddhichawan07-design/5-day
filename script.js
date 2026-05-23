const popup =
document.getElementById('popup');

const popupTitle =
document.getElementById('popupTitle');

const popupText =
document.getElementById('popupText');

const voiceNote =
document.getElementById('voiceNote');

function openLetter(title,text,audioSrc){

  popup.style.display = 'flex';

  popupTitle.innerHTML = title;

  popupText.innerHTML = text;

  // stop previous audio

  voiceNote.pause();

  voiceNote.currentTime = 0;

  // change audio source

  voiceNote.src = audioSrc;

  // reload audio

  voiceNote.load();
}

function closePopup(){

  popup.style.display = 'none';

  voiceNote.pause();

  voiceNote.currentTime = 0;
}