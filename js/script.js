$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
})

/**/
/*svg길이구하기*/ 
$(function(){
    $('.svgAni').find('path').each(function(i,path){
        const length = path.getTotallength();
        /*alert();*/
        console.log(length);
    })
})

$(function(){
    $('.animate').scrolla({
        moblie: true,
        once:false
    });
});


/*menuWrap*/
$(function(){
    $('.menuOpen button.open').on('click',function(){
        $('.menuOpen .menuWrap').addClass('on');
    });
    $('.menuOpen .menuWrap .close').on('click',function(){
        $('.menuOpen .menuWrap').removeClass('on');
    });
})

$(window) .on('scroll resize',function(){
    let scrollTop=$(document).scrollTop();
    /*console.log(scrollTop);*/
    bgColor();

    function bgColor(){
        if(scrollTop>1400){
            $('body').addClass('on')
        }
        if(scrollTop>2700){
            $('body').addClass('on')
        }
        else{
            $('body').removeClass('on')
        }
    }
})