var next_search;
var year_param = '';
var price_param = '';
var mileage_param = '';
var cookie_filter = false;
var orderby = '';
var searchFilter = [];
var searchFilterCookie = {};
var total_cars_js = 0;
var loadnext = 0;
var homepage = '&homepage';

searchFilter['sold'] = 'Available';


$(document).ready( function(){
// 	next_search = JSON.parse(search_init);
// 	search_init = next_search;
	
	getSearchResults(true,true);
	
	$("#stock").keyup(function(event){
		if(event.keyCode == 13){
			getResults();
		}
	});
});

function getResults(){

	var loc = 'used-inventory.htm';

	if( $('#stock').val().length > 1 ){ 
		searchFilterCookie['stock'] = $('#stock').val();
		
	}else {
		for( var f in fields ){
			if( document.getElementById(fields[ f ]) ){
				if( $('#'+ fields[ f ]).val().length > 1 ){
					searchFilterCookie[fields[ f ]] = $('#'+ fields[ f ]).val();
				}
			}
		}
	}

	document.cookie = "filter="+ JSON.stringify( searchFilterCookie ) +"::/"+ loc;
   	location.href = loc;
}

function gotoPage( addr ){

	location.href = addr;
}

function removeSearchFilter(name){
	searchFilter[name]="";
}

function setSearchBy(type,value,obj){

	searchFilter = [];
	if(type == 'type') searchFilter['type'] = $('#type').val();
	else {

		var stop = false;

		for( var f in fields ){
			var cur_field = fields[ f ];
			if( cur_field == 'stock' ) continue;
			
			if( document.getElementById( cur_field ) ){
				if( $('#'+ cur_field ).val().length > 1 ){
					searchFilter[cur_field] = $('#'+ cur_field).val();
				} else stop = true;
			}
// alert(stop);
			if( stop ) delete searchFilter[cur_field];
			if(cur_field != 'type') $('#'+ cur_field ).empty();
		}
	}
	getSearchResults(true,true);
}

function setSearchByRange(type,value,obj){
	
	var start = next_search[type][0];
	var end = next_search[type][next_search[type].length - 1];
	var range = eval(type+"_range");

	if(type != 'year'){
		range = parseInt(range) * 1000;

		start = parseInt(start / range) * range;
		end = (parseInt(end / range) * range) + range;
	}

	if((eval(type+'_param') == '') && (type != 'mileage')){

		data3 = '<p style="float: left; display: inline;">Start '+type+': '+value+'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Select end '+type+': to '+end+'</p><br style="clear: both;"/>';
		
		var print = false;
		
		var inc = parseInt(start);
		
		while( inc <= parseInt(end) ){
			
			if((inc >= value) && (print === false)){
				
				for( var i1 = 0; i1 < next_search[type].length; i1 ++){

					if(parseInt(next_search[type][i1]) >= value){
						inc = parseInt(next_search[type][i1] / range) * range + range;
						print = true;
						break;
					}

				}
			}

			if(print === true ){
				
				print = true;
				
				var show = inc;
				if(type != 'year') show = String(show).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

				data3+='<div class="col-lg-3 col-md-3 col-sm-6 col-xs-12"  onclick="setSearchByRange(\''+type+'\',\''+inc+'\',this)" xvalue="'+inc+'"><ins></ins><a href="javascript:;">'+show+'</a></div>';
			}
	
			if(inc >= 100000) inc = parseInt(range) * 5 + inc;
			else  inc = inc + parseInt(range);
		}

		$("#multi"+type+"_select").html(data3);
		
		eval(type+"_param = value");

	} else {
		var temp = eval(type+'_param');
		temp = value+"-"+temp
		eval(type+'_param = temp');
		
		if(value!=""&&total_cars_js>0){
			$(collapsables).each(function(index,element){
				if($(element).has(obj)){
					$(slider[index]).slideUp("slow");
				}
				
			});

			searchFilter[type] = eval(type+'_param');
			getSearchResults(true);
			year_param = '';
			price_param = '';
			mileage_param = '';
		}
	}
}

function adjustSearchFields(nodisplay){

	nodisplay = (nodisplay == 0 ) ? false : true;
	
	var activated_searches=0;
	var datacount=0;
	total_cars_js_prev=total_cars_js;
	total_cars_js=0;
	var selected_content='';
	var searchtitle = false;

	for(var f=0;f<fields.length;f++){
		
			if(fields[f] == "type") continue;
	//draw fields we can search for, not yet searched for
			var data3='';
			if( typeof next_search[fields[f]] != "undefined"  &&  next_search[fields[f]].length > 0 ) {
// 				if(next_search[fields[f]][fld] != ""){

					searchtitle = true;
					datacount ++;

				//--- Ranges----
					if((fields[f] == "price") || (fields[f] =="mileage")){

						var start = next_search[fields[f]][0];
						var end = next_search[fields[f]][next_search[fields[f]].length - 1];
						var range = eval(fields[f]+"_range");
								
						if(fields[f] != 'year'){
							range = range * 1000;
							start = parseInt(start / range) * range;
							end = (parseInt(end / range) * range) + range;
						}

						var i = parseInt(start);
						
						$('#'+ fields[f]).empty();
						$('#'+ fields[f]).append($('<option value="">All '+ fields[f] +'s</option>'));
						
						while( i < parseInt(end) ){

							var show = i;
							
							if(fields[f] == 'mileage'){
								if(i > start) data3 += '';
							} else if(fields[f] == 'price') {

								var selected = '';
								
								var showend = parseInt(show) + parseInt(range);

								show = String(show).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
								showend = String(showend).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

								if(searchFilter[fields[f]] == (i + range) +'-'+ i || next_search[fields[f]].length < 2 ) selected = 'selected';
								$('#'+ fields[f]).append($('<option value="'+ (i + range) +'-'+ i +'" '+ selected +'>'+ show +'-'+ showend +'</option>'));
								selected = '';
							}

							if(i >= 100000) i= i + (parseInt(range) * 5);
							else  i= i+parseInt(range);
						}
				//-----Exect fields------
					} else {

						$('#'+ fields[f]).empty();
						$('#'+ fields[f]).append($('<option value="">All '+ fields[f] +'s</option>'));

						for(var fld in next_search[fields[f]]){

							var selected = '';
							if( searchFilter[fields[f]] == next_search[fields[f]][fld] || next_search[fields[f]].length < 2 ) selected = 'selected';
							$('#'+ fields[f]).append($('<option value="'+ next_search[fields[f]][fld] +'" '+ selected +'>'+ next_search[fields[f]][fld] +'</option>'));
							selected = '';
						}
					}
					total_cars_js=datacount;
// 					totalcars=datacount;
// 				}
			} else $('#'+ fields[f]).empty();
	}
}

function getSearchResults(forcererun, inventory){
	
	if( typeof inventory === undefined ) {
		inventory = false;
	}

	searchFields=new Array();
	searchData=new Array();
	var data="";
	var offs='';
	var searchFilterCookie = {};
		
	for(var n in searchFilter){
		if((typeof(searchFilter[n])!="function") && (typeof(searchFilter[n])!="object") && (searchFilter[n]!="")){
			searchFilterCookie[ n ] = searchFilter[n];
			if(n=='offset') offs="&offset="+searchFilter[n];//we need to separate offset param so we can zero it down in case we'll get less cars then limit * current offset
			else data+="&"+n+"="+encodeURIComponent(searchFilter[n]);
		}
	}
	
	if(forcererun){
		
		if(offs!=''){
			if(searchFilter['offset']>total_cars_js && !SOLD_INVENTORY){//if current offset is more then qty of cars we have (and not sold or exotics) then take it out
				removeSearchFilter('offset');
			}else{
				data+=offs;
			}
		}

		hasmorecars=false;//turn off loading untill we load next section
// alert("isapi_xml.php?module=inventory"+ data + orderby + homepage);

		$.get( "isapi_xml.php?module=inventory&sold=Available"+ data + orderby + homepage ).done( function( text ) {

			var text1 = text.split("\n");
			totalcars = text1[0];

			next_search = [];
			next_search = JSON.parse(text1[1]);
				
			text = text.replace(text1[0], "");
			text = text.replace(text1[1], "");
				
			document.cookie = "filter="+ JSON.stringify( searchFilterCookie );
			
			adjustSearchFields();//<-this will also count total_cars_js

			if(loadnext>=totalcars) hasmorecars=false;
			else hasmorecars=true;//if has more cars then turn on loading
// alert(inventory);
			if(inventory) $('#container').html(text);
		});
	}
// 	window.scrollTo(0,0);
}