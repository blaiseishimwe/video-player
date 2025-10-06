const video = document.getElementById('video');
const playBtn = document.getElementById('play');
const stopBtn = document.getElementById('stop');
const progressBar = document.getElementById('progress');
const timeStamp = document.getElementById('timestamp');
const play = () => {
  if (playBtn.querySelector('i').classList.contains('fa-play')) {
    playBtn.querySelector('i').classList.remove('fa-play');
    playBtn.querySelector('i').classList.add('fa-pause');
    video.play();
  } else {
    playBtn.querySelector('i').classList.add('fa-play');
    playBtn.querySelector('i').classList.remove('fa-pause');
    video.pause();
  }
};
const stop = () => {
  video.pause();
  video.currentTime = 0;
  playBtn.querySelector('i').classList.add('fa-play');
  playBtn.querySelector('i').classList.remove('fa-pause');
};
const timeStampUpdate = () => {
  // Get minutes
  let minutes = Math.floor(video.currentTime / 60);
  if (minutes < 10) {
    minutes = '0' + String(minutes);
  }

  let seconds = Math.floor(video.currentTime % 60);
  if (seconds < 10) {
    seconds = '0' + String(seconds);
  }

  timeStamp.innerText = `${minutes}:${seconds}`;
  progressBar.value = (100 * video.currentTime) / video.duration;
};
video.addEventListener('timeupdate', timeStampUpdate);
video.addEventListener('click', play);
video.addEventListener('ended', stop);
playBtn.addEventListener('click', play);
stopBtn.addEventListener('click', stop);
progressBar.addEventListener(
  'click',
  (e) => (video.currentTime = (e.offsetX * video.duration) / 525)
);
