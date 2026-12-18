
	$(document).ready(function(e) {
       init_garage();
    });
	
	
	
	
	function init_garage()
	{
		
		 //view more
		$("#view_more").click(function(e) {
            $("a.car_elem").removeClass("hide_this");
			$(this).hide()
        });
		
		//notification option
			//prices
			$("select[name='priceMn']").on('change', function() {
				var minP = parseInt($(this).val());
				$('select[name="priceMx"] option').show();
				$('select[name="priceMx"] option').filter(function() {
					return parseInt($(this).val()) < minP;
				}).hide();
			});
			
			$("select[name='priceMx']").on('change', function() {
				var minP = parseInt($(this).val());
				$('select[name="priceMn"] option').show();
				$('select[name="priceMn"] option').filter(function() {
					return parseInt($(this).val()) > minP;
				}).hide();
			});
			//years
			$("select[name='yearMn']").on('change', function() {
				var minP = parseInt($(this).val());
				$('select[name="yearMx"] option').show();
				$('select[name="yearMx"] option').filter(function() {
					return parseInt($(this).val()) < minP;
				}).hide();
			});
			
			$("select[name='yearMx']").on('change', function() {
				var minP = parseInt($(this).val());
				$('select[name="yearMn"] option').show();
				$('select[name="yearMn"] option').filter(function() {
					return parseInt($(this).val()) > minP;
				}).hide();
			});
			//mileage
			$("select[name='mileageMn']").on('change', function() {
				var minP = parseInt($(this).val());
				$('select[name="mileageMx"] option').show();
				$('select[name="mileageMx"] option').filter(function() {
					return parseInt($(this).val()) < minP;
				}).hide();
			});
			
			$("select[name='mileageMx']").on('change', function() {
				var minP = parseInt($(this).val());
				$('select[name="mileageMn"] option').show();
				$('select[name="mileageMn"] option').filter(function() {
					return parseInt($(this).val()) > minP;
				}).hide();
			});
			//add to BD
			$("#add_price_car").click(function(e) {
                var make = $("#mgg_make").val(),
					model = $("#mgg_model").val(),
					mxYear = $('select[name="yearMx"]').val(),
					mnYear = $('select[name="yearMn"]').val(),
					mnPrice = $('select[name="priceMn"]').val(),
					mxPrice = $('select[name="priceMx"]').val(),
					mnMil = $('select[name="mileageMn"]').val(),
					mxMil = $('select[name="mileageMx"]').val();
				if(make && model){
					//alert($('select[name="yearMx"]').val());
					if(!mnYear){
						mnYear = $('select[name="yearMx"] option:last').val();
					}
					if(!mxYear){
						mxYear = $('select[name="yearMx"] option:eq(1)').val();
					}
					if(!mnPrice){
						mnPrice = $('select[name="priceMn"] option:eq(1)').val();
					}
					if(!mxPrice){
						mxPrice = $('select[name="priceMx"] option:last').val();
					}
					if(!mnMil){
						mnMil = $('select[name="mileageMn"] option:eq(1)').val();
					}
					if(!mxMil){
						mxMil = $('select[name="mileageMx"] option:last').val();
					}
					$.post("my_garage.php",
					{
						action: 	"notification_add",
						make: 		$("#mgg_make").val(),
						model: 		$("#mgg_model").val(),
						color: 		$("#mgg_color").val(),
						yearMn: 	mnYear,
						yearMx: 	mxYear,
						priceMn:	mnPrice,
						priceMx:	mxPrice,
						mileageMn: 	mnMil,
						mileageMx: 	mxMil,
					},
					function(data, status){
						if(status === "success"){
							if(data.type === 'success'){
								
								$("#mgg_make").val($("#mgg_make option:first").val());
								$("#mgg_make option").show();
								$("#mgg_model").val($("#mgg_model option:first").val());
								$("#mgg_model option").show();
								$("#mgg_color").val($("#mgg_color option:first").val());
								$('select[name="yearMn"]').val($('#select[name="yearMn"] option:first').val());
								$('select[name="yearMn"]').show();
								$('select[name="yearMx"]').val($('#select[name="yearMx"] option:first').val());
								$('select[name="yearMx"]').show();
								$('select[name="priceMn"]').val($('#select[name="priceMn"] option:first').val());
								$('select[name="priceMn"]').show();
								$('select[name="priceMx"]').val($('#select[name="priceMx"] option:first').val());
								$('select[name="priceMx"]').show();
								$('select[name="mileageMn"]').val($('#select[name="mileageMn"] option:first').val());
								$('select[name="mileageMn"]').show();
								$('select[name="mileageMx"]').val($('#select[name="mileageMx"] option:first').val());
								$('select[name="mileageMx"]').show();
								
								
								var color;
								
								if(!data.message.color){
									color = 'NaN';
								}else{
									color = data.message.color;
								}
								var nitif_el =
								"<div class='save_car'>"+
									"<div class='title'>"+data.message.make+" "+data.message.model+"</div>"+
									"<div class='hide_deteil'>"+
										"<a href='#' class='sCarDesc'>"+
											"<div><span>Year:</span>"+data.message.beginyear+" - "+data.message.endyear+"</div>"+
											"<div><span>Color:</span>"+color+"</div>"+
											"<div><span>Miles:</span>"+data.message.minmiles+" - "+data.message.maxmiles+"</div>"+
											"<div><span>Price:</span>$"+data.message.lowprice+" - $"+data.message.highprice+"</div>"+
										"</a>"+
										"<div class='sClinks'>"+
											"<span class='del_save del_notif' data-id='"+data.message.id+"'>Remove</span>"+
										"</div>"+
									"</div>"+
								"</div>";
								$(".notif_car").append(nitif_el);
							}else if(data.type === 'error'){ 
								alert(data.message);
							}  
						}
						
					});
				}else{
					alert("Please select at least make and model.");
				}
            });	
		//end notification option
		$('.saved_cars_bl').on('click', '.save_car .title', function() {
			 $(this).parent().toggleClass("open");
		});
		$('.notif_car').on('click', '.save_car .title', function() {
			 $(this).parent().toggleClass("open");
		});
		
		//Pin UP
		
		//alert($(".pin:not(.hasFunc)").eq(0).parent().html());
		
		$(".pin:not(.hasFunc)").click(function(e) {
			
			e.preventDefault();
			e.stopPropagation();
			if(!$(this).hasClass("pincount")){
				if(!$(this).hasClass("active")){
					e.stopPropagation();
					$.post("my_garage.php",
					{
						action: "pin_it",
						car_id: $(this).attr("data-pin")
					},
					function(data, status){

						if(status === "success"){
							
							if(data.type === 'success'){
								insert_save_car(data.id);
								$("[data-pin='" +data.id + "']").addClass("active");
								var count = parseInt($(".pincount .text").text());
								if(count == 9){
									count = count +1;
								}else{
									count = count+1;
									count = "0"+count;
								}
								$(".pincount .text").text(count);
							}else if(data.type === 'error'){ 
								alert(data.message);
							} 
						}
						
					});
				}else{
					$.post("my_garage.php",
					{
						action: "delete_save",
						car_id: $(this).attr("data-pin")
						
					},
					function(data, status){
						if(status === "success"){
							if(data.type === 'success'){
								 $(".save_car").find("[data-id='" +data.id + "']").parents(".save_car").remove();
								 var count = parseInt($(".pincount .text").text());
								 count = count-1;
								 count = "0"+count;
								 $(".pincount .text").text(count);
								 $("[data-pin='" + data.id + "']").removeClass("active"); 
							}else if(data.type === 'error'){ 
								alert(data.message);
							}  
						}
						
					});
				}
			}
        });

		//alert($(".pin:not(.hasFunc)").eq(0).parent().html());
		
		$(".pin:not(.hasFunc)").addClass("hasFunc");
		
		$(".save_this").click(function(e) {
            e.preventDefault();
			e.stopPropagation();
			$(this).parents(".car-col").find(".pin").trigger( "click" );
        });
		
		
		$( 'body' ).on( 'click', ".save_this_deteil", function(e) {
			e.preventDefault();
			$(this).parents(".deteil").find(".pin").trigger( "click" );
        });
		
		//$(".pin").tooltip(); 
		$(".save_this").tooltip(); 

		//doc ready
		$.post("my_garage.php",
			{
				action: "get_pined", 
			},
			function(data, status){
				if(status === "success"){
					
					if(data.type === 'success'){
						var i = 0;
							
						while (data.message[i]) {
							//console.log(data.message[i]);
							var ids = data.message[i].id;
							$("[data-pin='" + ids + "']").addClass("active"); 
							i++;
						}
						var count = data.message.length;
						if(count != 10){
							count = "0"+count;
						}
						  
						$(".pincount span.text").text(count);
					}else if(data.type === 'error'){ 
					}  
				}
				
			});
				
		//remove element
		$('.notif_car').on('click', '.save_car span.del_notif', function() {
			$.post("my_garage.php",
			{
				action: "delete_notif",
				notif_id: $(this).attr("data-id")
			},
			function(data, status){
				if(status === "success"){
					if(data.type === 'success'){
						 $(".notif_car").find("[data-id='" +data.id + "']").parents(".save_car").remove();
					}else if(data.type === 'error'){ 
						alert(data.message);
					}  
				}
				
			});
		});
		
		$("span.del_save").click(function(e) {
			$.post("my_garage.php",
			{
				action: "delete_save",
				car_id: $(this).attr("data-id")
			},
			function(data, status){
				if(status === "success"){
					if(data.type === 'success'){
						 $(".save_car").find("[data-id='" +data.id + "']").parents(".save_car").remove();
						 var count = parseInt($(".pincount .text").text());
						 count = count-1;
						 count = "0"+count;
						 $(".pincount .text").text(count);
						 $("[data-pin='" + data.id + "']").removeClass("active"); 
					}else if(data.type === 'error'){ 
						alert(data.message);
					}  
				}
				
			});
        });
				
		$(".mgg_login").click(function(e) {
			e.preventDefault();
			$( '.mygarage-auth-section .inner .form:first-child' ).hide();
			$( '.mygarage-auth-section' ).fadeIn();
        });
		
		//log reg popup
		$( 'body' ).on( 'click', '.mgg_reg', function( e ){
			e.preventDefault();
			$( '.mygarage-auth-section .inner .form:last-child' ).hide();
			$( '.mygarage-auth-section' ).fadeIn();
		});
		
		$( '.mygarage-auth-section .head .exit' ).on( 'click', function( e ){
		e.preventDefault();
			$( '.mygarage-auth-section' ).fadeOut();
			$( '.mygarage-auth-section .inner .form' ).show();
		});
		
		//Edit profile data
		$( 'body' ).on( 'click', '#edit_prof', function( e ){
			$( '.mygarage-auth-section .inner .form:last-child' ).hide();
			var f_name = $('span#f_name').text(),l_name = $('span#l_name').text(),email = $('span#mgg_email').text(),phone = $('span#mgg_phone').text();
			$("input[name='mgg_fname']").val(f_name);
			$("input[name='mgg_lname']").val(l_name);
			$("input[name='mgg_email']").val(email);
			$("input[name='mgg_phone']").val(phone);
			$("#mgg_reg_form button").text('Update').addClass('update');
			$( '.mygarage-auth-section' ).fadeIn();
		});
		
		$( 'body' ).on( 'click', 'form#mgg_reg_form button', function( e ){
			if($(this).hasClass('update')){
				e.preventDefault();
				$.post("my_garage.php",
				{
					action: "update_user",
					f_name: $("input[name='mgg_fname']").val(),
					l_name: $("input[name='mgg_lname']").val(),
					memail: $("input[name='mgg_email']").val(),
					mphone: $("input[name='mgg_phone']").val(),
				},
				function(data, status){
					if(status === "success"){
						if(data.type === 'success'){
							$('span#f_name').text(data.message.first_name);
							$('span#l_name').text(data.message.last_name);
							$('span#mgg_email').text(data.message.email);
							$('span#mgg_phone').text(data.message.phone);
							$( '.mygarage-auth-section' ).fadeOut();
						}else if(data.type === 'error'){ 
						}  
					}
					
				});
				$(this).removeClass('update');
			}
		});
		
		//Car notif list
		$( 'body' ).on( 'click', '.see_notif_list', function( e ){
			e.preventDefault();
			
			$(this).parents('.hide_deteil').find(".car_list_hide").slideToggle( "slow", "linear" );
		});
	}
	
	
	function insert_save_car($id){
		$.post("my_garage.php",
		{
			action: "get_car",
			car_id: $id
		},
		function(data, status){
			if(status === "success"){
				if(data.type === 'success'){
					data.message = data.message[0];
					var sold = clink = "";
					if(data.message.sold != "Available"){
						sold = " (Sold)";
					}
					clink = $("[data-pin='" + data.id + "']").parent().parent().attr('href');
					var save_el =
					'<div class="save_car">'+
						'<div class="title">'+data.message.year+' '+data.message.make+' '+data.message.model+sold+'<?php echo $name.$sold;?></div>'+
						'<div class="hide_deteil">'+
							'<a href="'+clink+'" class="sCarDesc">'+
								'<div><span>Int.:</span>'+data.message.int_color+'</div>'+
								'<div><span>Ext.:</span>'+data.message.ext_color+'</div>'+
								'<div><span>Miles:</span>'+data.message.mileage+'</div>'+
								'<div><span>Price:</span>'+data.message.price+'</div>'+
							'</a>'+
							'<div class="sClinks">'+
								'<span class="del_save" data-id="'+data.id+'">Remove</span>'+
								'<a href="'+clink+'">Car Details</a>'+
							'</div>'+
						'</div>'+
					'</div>';
					
					$(".saved_cars_bl").append(save_el).find(".error").remove();;	
				}else if(data.type === 'error'){ 
					console.log(data.message);
				}  
			}
			
		});
	}
