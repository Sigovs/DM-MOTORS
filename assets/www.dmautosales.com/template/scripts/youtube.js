var tag = document.createElement('script');

tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  
var player;
function onYouTubeIframeAPIReady() {
    player = new YT.Player('banner-video-1', {
	  height: '586',
	  width: '1920',
	  videoId: 'Jx3V3vAnqsQ',
	  events: {
	    'onReady': onPlayerReady,
	    'onStateChange': onPlayerStateChange
      }
    });
}

function onPlayerReady(event) {
	//event.target.playVideo();
}
  
function onPlayerStateChange(event) {
    if (event.data == YT.PlayerState.PLAYING ) {
      $bannerSlider.slick( 'slickPause' );
    } else if( event.data == YT.PlayerState.PAUSED || event.data == YT.PlayerState.ENDED ) {
    	$bannerSlider.slick( 'slickPlay' );
    }
}