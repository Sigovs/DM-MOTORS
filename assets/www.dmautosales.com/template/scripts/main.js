var $bannerSlider;
var stickyFooter;
var setCookie;
var getCookie;
;(function(){
	
	/*
	 * hide title tooltips on mouse over
	 */
	$( document ).ready(function(){
		var cachedTitle = '';
		$( 'a[title]' ).on( 'mouseenter', function(){
			var $this = $( this );
			cachedTitle = $this.attr( 'title' );
			$this.removeAttr( 'title' );
		}).on( 'mouseleave', function(){
			var $this = $( this );
			if( cachedTitle ) {
				$this.attr( 'title', cachedTitle );
			}
		});
	});
	
	/*
   * mobile - head - body padding
   */
  var headerPadTop = function(){
      var $header = $( 'header' );
      if( $( 'body' ).hasClass( 'home' ) ) {
          return;
      }
      var headerHeight = $header.outerHeight( true );
      if( $header.css( 'position' ) == 'relative' ) {
          headerHeight = 0;
      }
      $( 'body' ).css( 'padding-top', headerHeight );
  }
  headerPadTop();
  $( document ).ready( headerPadTop );
  $( window ).resize( headerPadTop );
	
	/*
   * main navigation hamburger menu
   */
  $( 'header .menu-toggle' ).on( 'click touchstart', function( e ){
    e.preventDefault();
    var $nav = $( 'header .menu' );
    $nav.slideToggle();
  });
	
	/* 
	 * main banner slider 
	 */
	$bannerSlider = $( 'banner .slider' );
	$bannerSlider.on( 'init', function(event, slick){
		//$( 'banner .slider .slide' ).matchHeight();
		//$( 'banner .slider .slide .matchy' ).matchHeight();
		$( 'banner .slider .slide[data-slick-index="0"]' ).addClass( 'slide-done' );
		/*
		$( 'banner .slider .slide' ).each( function(){
			var $this = $( this );
			var title = $this.attr( 'data-title' );
			var $dot = $( 'banner ul.slick-dots li:nth-child(' + ( $this.index() + 1 ) + ')' );
			var $span = $( '<span/>' ).text( title );
			$dot.addClass( 'clearfix' ).append( $span );
		});
		*/
	});
	$bannerSlider.on('beforeChange', function(event, slick, currentSlide, nextSlide){
		$( 'banner .slider .slide' ).removeClass( 'slide-done' );
		$( 'section.banner-buttons .type' ).removeClass( 'active' );
		$( 'section.banner-buttons .type[data-index="' + nextSlide + '"]' ).addClass( 'active' );
	});
	$bannerSlider.on('afterChange', function(event, slick, currentSlide, nextSlide){
		$( 'banner .slider .slide[data-slick-index="' + currentSlide + '"]' ).addClass( 'slide-done' );
	});
	$bannerSlider.slick( {
		fade: true,
		autoplay: true,
		autoplaySpeed: 5000,
		speed: 1500,
		arrows: false,
		dots: true,
		pauseOnHover: false,
		pauseOnDotsHover: true
	});
	
	/*
	 * stop propagation
	 */
	$( 'body' ).on( 'click', '.stopprop', function( e ){
		e.stopPropagation();
	});
	
	/* 
	 * fancybox
	 */
	$( document ).ready( function(){
		$( '.fancybox' ).fancybox();
	});
	
	/* 
	 * sticky footer 
	 */
	stickyFooter = function(){
	  return;
		var page = {
			height: $( '#header' ).height() + $( '#page' ).height()
		}
		var footer = {
			height: $( '#footer' ).height()
		}
		if( $( window ).height() > page.height + footer.height ) {
			$( '#footer' ).addClass( 'sticky-footer' );
		} else {
			$( '#footer' ).removeClass( 'sticky-footer' );
		}
	}
	$( window ).load(function() {
		stickyFooter();
	}).resize(function(){
		stickyFooter();
	});
	
	/*
	 * datepicker
	 */
	Date.parseDate = function( input, format ){
		// you code for convert string to date object
		// simplest variant - use native Date.parse, not given format parametr
		return Date.parse(input);
	};
	Date.prototype.dateFormat = function( format ){
		var d = this;
		var date = (d.getUTCMonth()+1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
		return date;
	};
	$( document ).ready( function(){
		var d = new Date();
		var date = (d.getUTCMonth()+1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
		jQuery( '.datepicker' ).datetimepicker({
			//value: date,
			mark: false,
			timepicker: false,
			format: 'm/d/Y',
			formatDate: 'm/d/Y',
			inline: false,
			startDate: new Date()
		});
	});
	
	/*
	 * cookies
	 */
	setCookie = function(cname, cvalue, exdays) {
	    var d = new Date();
	    d.setTime(d.getTime() + (exdays*24*60*60*1000));
	    var expires = "expires="+d.toUTCString();
	    document.cookie = cname + "=" + cvalue + "; " + expires;
	}
  getCookie = function(cname) {
	    var name = cname + "=";
	    var ca = document.cookie.split(';');
	    for(var i=0; i<ca.length; i++) {
	        var c = ca[i];
	        while (c.charAt(0)==' ') c = c.substring(1);
	        if (c.indexOf(name) == 0) return c.substring(name.length,c.length);
	    }
	    return "";
	}
	
	/* 
	 * misc js goes here:
	 */
  if( !getCookie( 'inventory_style' ) ) {
    setCookie( 'inventory_style', 'list', 7 );
  }
	
})();
