goog.provide('portfolio.ui.css');
portfolio.ui.css.find_link_by_href = (function portfolio$ui$css$find_link_by_href(el,path){
return cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__42336_SHARP_){
return clojure.string.includes_QMARK_(p1__42336_SHARP_.href,path);
}),cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(el.querySelectorAll("link"))));
});
portfolio.ui.css.create_css_link = (function portfolio$ui$css$create_css_link(var_args){
var args__5732__auto__ = [];
var len__5726__auto___42646 = arguments.length;
var i__5727__auto___42647 = (0);
while(true){
if((i__5727__auto___42647 < len__5726__auto___42646)){
args__5732__auto__.push((arguments[i__5727__auto___42647]));

var G__42649 = (i__5727__auto___42647 + (1));
i__5727__auto___42647 = G__42649;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return portfolio.ui.css.create_css_link.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(portfolio.ui.css.create_css_link.cljs$core$IFn$_invoke$arity$variadic = (function (path,p__42342){
var vec__42343 = p__42342;
var map__42346 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42343,(0),null);
var map__42346__$1 = cljs.core.__destructure_map(map__42346);
var media = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42346__$1,new cljs.core.Keyword(null,"media","media",-1066138403));
var link = document.createElement("link");
(link.href = path);

(link.rel = "stylesheet");

(link.type = "text/css");

(link.portfolio = "portfolio");

if(cljs.core.truth_(media)){
(link.media = media);
} else {
}

return link;
}));

(portfolio.ui.css.create_css_link.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(portfolio.ui.css.create_css_link.cljs$lang$applyTo = (function (seq42337){
var G__42338 = cljs.core.first(seq42337);
var seq42337__$1 = cljs.core.next(seq42337);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42338,seq42337__$1);
}));

portfolio.ui.css.reload_css_file = (function portfolio$ui$css$reload_css_file(file){
var seq__42351 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.body.querySelectorAll("iframe")));
var chunk__42352 = null;
var count__42353 = (0);
var i__42354 = (0);
while(true){
if((i__42354 < count__42353)){
var iframe = chunk__42352.cljs$core$IIndexed$_nth$arity$2(null, i__42354);
var iframe_head_42655 = (function (){var G__42390 = iframe;
var G__42390__$1 = (((G__42390 == null))?null:G__42390.contentWindow);
var G__42390__$2 = (((G__42390__$1 == null))?null:G__42390__$1.document);
if((G__42390__$2 == null)){
return null;
} else {
return G__42390__$2.head;
}
})();
var original_42656 = portfolio.ui.css.find_link_by_href(iframe_head_42655,file);
var reloaded_42657 = portfolio.ui.css.create_css_link([cljs.core.str.cljs$core$IFn$_invoke$arity$1(file),"?",cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).getTime())].join(''));
reloaded_42657.addEventListener("load",((function (seq__42351,chunk__42352,count__42353,i__42354,iframe_head_42655,original_42656,reloaded_42657,iframe){
return (function portfolio$ui$css$reload_css_file_$_done(_){
var temp__5823__auto___42658 = (function (){var G__42393 = original_42656;
if((G__42393 == null)){
return null;
} else {
return G__42393.parentNode;
}
})();
if(cljs.core.truth_(temp__5823__auto___42658)){
var parent_42659 = temp__5823__auto___42658;
parent_42659.removeChild(original_42656);
} else {
}

return reloaded_42657.removeEventListener("load",portfolio$ui$css$reload_css_file_$_done);
});})(seq__42351,chunk__42352,count__42353,i__42354,iframe_head_42655,original_42656,reloaded_42657,iframe))
);

iframe_head_42655.appendChild(reloaded_42657);


var G__42660 = seq__42351;
var G__42661 = chunk__42352;
var G__42662 = count__42353;
var G__42663 = (i__42354 + (1));
seq__42351 = G__42660;
chunk__42352 = G__42661;
count__42353 = G__42662;
i__42354 = G__42663;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42351);
if(temp__5823__auto__){
var seq__42351__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42351__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42351__$1);
var G__42664 = cljs.core.chunk_rest(seq__42351__$1);
var G__42665 = c__5525__auto__;
var G__42666 = cljs.core.count(c__5525__auto__);
var G__42667 = (0);
seq__42351 = G__42664;
chunk__42352 = G__42665;
count__42353 = G__42666;
i__42354 = G__42667;
continue;
} else {
var iframe = cljs.core.first(seq__42351__$1);
var iframe_head_42668 = (function (){var G__42400 = iframe;
var G__42400__$1 = (((G__42400 == null))?null:G__42400.contentWindow);
var G__42400__$2 = (((G__42400__$1 == null))?null:G__42400__$1.document);
if((G__42400__$2 == null)){
return null;
} else {
return G__42400__$2.head;
}
})();
var original_42669 = portfolio.ui.css.find_link_by_href(iframe_head_42668,file);
var reloaded_42670 = portfolio.ui.css.create_css_link([cljs.core.str.cljs$core$IFn$_invoke$arity$1(file),"?",cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).getTime())].join(''));
reloaded_42670.addEventListener("load",((function (seq__42351,chunk__42352,count__42353,i__42354,iframe_head_42668,original_42669,reloaded_42670,iframe,seq__42351__$1,temp__5823__auto__){
return (function portfolio$ui$css$reload_css_file_$_done(_){
var temp__5823__auto___42672__$1 = (function (){var G__42401 = original_42669;
if((G__42401 == null)){
return null;
} else {
return G__42401.parentNode;
}
})();
if(cljs.core.truth_(temp__5823__auto___42672__$1)){
var parent_42674 = temp__5823__auto___42672__$1;
parent_42674.removeChild(original_42669);
} else {
}

return reloaded_42670.removeEventListener("load",portfolio$ui$css$reload_css_file_$_done);
});})(seq__42351,chunk__42352,count__42353,i__42354,iframe_head_42668,original_42669,reloaded_42670,iframe,seq__42351__$1,temp__5823__auto__))
);

iframe_head_42668.appendChild(reloaded_42670);


var G__42679 = cljs.core.next(seq__42351__$1);
var G__42680 = null;
var G__42681 = (0);
var G__42682 = (0);
seq__42351 = G__42679;
chunk__42352 = G__42680;
count__42353 = G__42681;
i__42354 = G__42682;
continue;
}
} else {
return null;
}
}
break;
}
});
portfolio.ui.css.load_css_files = (function portfolio$ui$css$load_css_files(paths){
var seq__42403 = cljs.core.seq(paths);
var chunk__42404 = null;
var count__42405 = (0);
var i__42406 = (0);
while(true){
if((i__42406 < count__42405)){
var path = chunk__42404.cljs$core$IIndexed$_nth$arity$2(null, i__42406);
if(cljs.core.truth_(portfolio.ui.css.find_link_by_href(document.head,path))){
} else {
document.head.appendChild(portfolio.ui.css.create_css_link.cljs$core$IFn$_invoke$arity$variadic(path,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"media","media",-1066138403),"portfolio"], null)], 0)));
}


var G__42684 = seq__42403;
var G__42685 = chunk__42404;
var G__42686 = count__42405;
var G__42687 = (i__42406 + (1));
seq__42403 = G__42684;
chunk__42404 = G__42685;
count__42405 = G__42686;
i__42406 = G__42687;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42403);
if(temp__5823__auto__){
var seq__42403__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42403__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42403__$1);
var G__42689 = cljs.core.chunk_rest(seq__42403__$1);
var G__42690 = c__5525__auto__;
var G__42691 = cljs.core.count(c__5525__auto__);
var G__42692 = (0);
seq__42403 = G__42689;
chunk__42404 = G__42690;
count__42405 = G__42691;
i__42406 = G__42692;
continue;
} else {
var path = cljs.core.first(seq__42403__$1);
if(cljs.core.truth_(portfolio.ui.css.find_link_by_href(document.head,path))){
} else {
document.head.appendChild(portfolio.ui.css.create_css_link.cljs$core$IFn$_invoke$arity$variadic(path,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"media","media",-1066138403),"portfolio"], null)], 0)));
}


var G__42693 = cljs.core.next(seq__42403__$1);
var G__42694 = null;
var G__42695 = (0);
var G__42696 = (0);
seq__42403 = G__42693;
chunk__42404 = G__42694;
count__42405 = G__42695;
i__42406 = G__42696;
continue;
}
} else {
return null;
}
}
break;
}
});
portfolio.ui.css.on_head_mutation = (function portfolio$ui$css$on_head_mutation(mutations,paths){
var paths__$1 = cljs.core.set(paths);
var seq__42432 = cljs.core.seq(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(paths__$1,cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (paths__$1){
return (function (p1__42427_SHARP_){
return cljs.core.second(cljs.core.re_find(/(?:https?:\/\/[^\/]+)?([^\?]+)/,p1__42427_SHARP_));
});})(paths__$1))
,cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (paths__$1){
return (function (p1__42426_SHARP_){
return p1__42426_SHARP_.href;
});})(paths__$1))
,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["LINK",null], null), null),((function (paths__$1){
return (function (p1__42425_SHARP_){
return p1__42425_SHARP_.tagName;
});})(paths__$1))
),cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(((function (paths__$1){
return (function (p1__42424_SHARP_){
return p1__42424_SHARP_.addedNodes;
});})(paths__$1))
,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([mutations], 0)))))));
var chunk__42433 = null;
var count__42434 = (0);
var i__42435 = (0);
while(true){
if((i__42435 < count__42434)){
var path = chunk__42433.cljs$core$IIndexed$_nth$arity$2(null, i__42435);
portfolio.ui.css.reload_css_file(path);


var G__42701 = seq__42432;
var G__42702 = chunk__42433;
var G__42703 = count__42434;
var G__42704 = (i__42435 + (1));
seq__42432 = G__42701;
chunk__42433 = G__42702;
count__42434 = G__42703;
i__42435 = G__42704;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42432);
if(temp__5823__auto__){
var seq__42432__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42432__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42432__$1);
var G__42705 = cljs.core.chunk_rest(seq__42432__$1);
var G__42707 = c__5525__auto__;
var G__42708 = cljs.core.count(c__5525__auto__);
var G__42709 = (0);
seq__42432 = G__42705;
chunk__42433 = G__42707;
count__42434 = G__42708;
i__42435 = G__42709;
continue;
} else {
var path = cljs.core.first(seq__42432__$1);
portfolio.ui.css.reload_css_file(path);


var G__42710 = cljs.core.next(seq__42432__$1);
var G__42711 = null;
var G__42712 = (0);
var G__42713 = (0);
seq__42432 = G__42710;
chunk__42433 = G__42711;
count__42434 = G__42712;
i__42435 = G__42713;
continue;
}
} else {
return null;
}
}
break;
}
});
portfolio.ui.css.watch_css_reloads = (function portfolio$ui$css$watch_css_reloads(paths){
var observer = (new MutationObserver((function (ms){
return portfolio.ui.css.on_head_mutation(ms,paths);
})));
observer.observe(document.head,({"attributes": true, "subtree": true, "childList": true}));

return observer;
});
portfolio.ui.css.replace_loaded_css_files = (function portfolio$ui$css$replace_loaded_css_files(paths){
var seq__42477 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.body.querySelectorAll("iframe")));
var chunk__42478 = null;
var count__42479 = (0);
var i__42480 = (0);
while(true){
if((i__42480 < count__42479)){
var iframe = chunk__42478.cljs$core$IIndexed$_nth$arity$2(null, i__42480);
var head_42715 = (function (){var G__42561 = iframe;
var G__42561__$1 = (((G__42561 == null))?null:G__42561.contentWindow);
var G__42561__$2 = (((G__42561__$1 == null))?null:G__42561__$1.document);
if((G__42561__$2 == null)){
return null;
} else {
return G__42561__$2.head;
}
})();
var seq__42563_42717 = cljs.core.seq(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__42477,chunk__42478,count__42479,i__42480,head_42715,iframe){
return (function (p1__42476_SHARP_){
return p1__42476_SHARP_.portfolio;
});})(seq__42477,chunk__42478,count__42479,i__42480,head_42715,iframe))
,cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(head_42715.querySelectorAll("link"))));
var chunk__42564_42718 = null;
var count__42565_42719 = (0);
var i__42566_42720 = (0);
while(true){
if((i__42566_42720 < count__42565_42719)){
var link_42721 = chunk__42564_42718.cljs$core$IIndexed$_nth$arity$2(null, i__42566_42720);
link_42721.parentNode.removeChild(link_42721);


var G__42722 = seq__42563_42717;
var G__42723 = chunk__42564_42718;
var G__42724 = count__42565_42719;
var G__42725 = (i__42566_42720 + (1));
seq__42563_42717 = G__42722;
chunk__42564_42718 = G__42723;
count__42565_42719 = G__42724;
i__42566_42720 = G__42725;
continue;
} else {
var temp__5823__auto___42727 = cljs.core.seq(seq__42563_42717);
if(temp__5823__auto___42727){
var seq__42563_42728__$1 = temp__5823__auto___42727;
if(cljs.core.chunked_seq_QMARK_(seq__42563_42728__$1)){
var c__5525__auto___42729 = cljs.core.chunk_first(seq__42563_42728__$1);
var G__42730 = cljs.core.chunk_rest(seq__42563_42728__$1);
var G__42731 = c__5525__auto___42729;
var G__42732 = cljs.core.count(c__5525__auto___42729);
var G__42733 = (0);
seq__42563_42717 = G__42730;
chunk__42564_42718 = G__42731;
count__42565_42719 = G__42732;
i__42566_42720 = G__42733;
continue;
} else {
var link_42738 = cljs.core.first(seq__42563_42728__$1);
link_42738.parentNode.removeChild(link_42738);


var G__42739 = cljs.core.next(seq__42563_42728__$1);
var G__42741 = null;
var G__42742 = (0);
var G__42743 = (0);
seq__42563_42717 = G__42739;
chunk__42564_42718 = G__42741;
count__42565_42719 = G__42742;
i__42566_42720 = G__42743;
continue;
}
} else {
}
}
break;
}

var seq__42579_42747 = cljs.core.seq(paths);
var chunk__42580_42748 = null;
var count__42581_42749 = (0);
var i__42582_42750 = (0);
while(true){
if((i__42582_42750 < count__42581_42749)){
var path_42753 = chunk__42580_42748.cljs$core$IIndexed$_nth$arity$2(null, i__42582_42750);
head_42715.appendChild(portfolio.ui.css.create_css_link(path_42753));


var G__42758 = seq__42579_42747;
var G__42759 = chunk__42580_42748;
var G__42760 = count__42581_42749;
var G__42761 = (i__42582_42750 + (1));
seq__42579_42747 = G__42758;
chunk__42580_42748 = G__42759;
count__42581_42749 = G__42760;
i__42582_42750 = G__42761;
continue;
} else {
var temp__5823__auto___42766 = cljs.core.seq(seq__42579_42747);
if(temp__5823__auto___42766){
var seq__42579_42767__$1 = temp__5823__auto___42766;
if(cljs.core.chunked_seq_QMARK_(seq__42579_42767__$1)){
var c__5525__auto___42774 = cljs.core.chunk_first(seq__42579_42767__$1);
var G__42775 = cljs.core.chunk_rest(seq__42579_42767__$1);
var G__42776 = c__5525__auto___42774;
var G__42777 = cljs.core.count(c__5525__auto___42774);
var G__42778 = (0);
seq__42579_42747 = G__42775;
chunk__42580_42748 = G__42776;
count__42581_42749 = G__42777;
i__42582_42750 = G__42778;
continue;
} else {
var path_42779 = cljs.core.first(seq__42579_42767__$1);
head_42715.appendChild(portfolio.ui.css.create_css_link(path_42779));


var G__42780 = cljs.core.next(seq__42579_42767__$1);
var G__42781 = null;
var G__42782 = (0);
var G__42783 = (0);
seq__42579_42747 = G__42780;
chunk__42580_42748 = G__42781;
count__42581_42749 = G__42782;
i__42582_42750 = G__42783;
continue;
}
} else {
}
}
break;
}


var G__42784 = seq__42477;
var G__42785 = chunk__42478;
var G__42786 = count__42479;
var G__42787 = (i__42480 + (1));
seq__42477 = G__42784;
chunk__42478 = G__42785;
count__42479 = G__42786;
i__42480 = G__42787;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42477);
if(temp__5823__auto__){
var seq__42477__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42477__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42477__$1);
var G__42789 = cljs.core.chunk_rest(seq__42477__$1);
var G__42790 = c__5525__auto__;
var G__42791 = cljs.core.count(c__5525__auto__);
var G__42792 = (0);
seq__42477 = G__42789;
chunk__42478 = G__42790;
count__42479 = G__42791;
i__42480 = G__42792;
continue;
} else {
var iframe = cljs.core.first(seq__42477__$1);
var head_42793 = (function (){var G__42590 = iframe;
var G__42590__$1 = (((G__42590 == null))?null:G__42590.contentWindow);
var G__42590__$2 = (((G__42590__$1 == null))?null:G__42590__$1.document);
if((G__42590__$2 == null)){
return null;
} else {
return G__42590__$2.head;
}
})();
var seq__42591_42794 = cljs.core.seq(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__42477,chunk__42478,count__42479,i__42480,head_42793,iframe,seq__42477__$1,temp__5823__auto__){
return (function (p1__42476_SHARP_){
return p1__42476_SHARP_.portfolio;
});})(seq__42477,chunk__42478,count__42479,i__42480,head_42793,iframe,seq__42477__$1,temp__5823__auto__))
,cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(head_42793.querySelectorAll("link"))));
var chunk__42592_42795 = null;
var count__42593_42796 = (0);
var i__42594_42797 = (0);
while(true){
if((i__42594_42797 < count__42593_42796)){
var link_42798 = chunk__42592_42795.cljs$core$IIndexed$_nth$arity$2(null, i__42594_42797);
link_42798.parentNode.removeChild(link_42798);


var G__42799 = seq__42591_42794;
var G__42800 = chunk__42592_42795;
var G__42801 = count__42593_42796;
var G__42802 = (i__42594_42797 + (1));
seq__42591_42794 = G__42799;
chunk__42592_42795 = G__42800;
count__42593_42796 = G__42801;
i__42594_42797 = G__42802;
continue;
} else {
var temp__5823__auto___42803__$1 = cljs.core.seq(seq__42591_42794);
if(temp__5823__auto___42803__$1){
var seq__42591_42804__$1 = temp__5823__auto___42803__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42591_42804__$1)){
var c__5525__auto___42806 = cljs.core.chunk_first(seq__42591_42804__$1);
var G__42807 = cljs.core.chunk_rest(seq__42591_42804__$1);
var G__42808 = c__5525__auto___42806;
var G__42809 = cljs.core.count(c__5525__auto___42806);
var G__42810 = (0);
seq__42591_42794 = G__42807;
chunk__42592_42795 = G__42808;
count__42593_42796 = G__42809;
i__42594_42797 = G__42810;
continue;
} else {
var link_42812 = cljs.core.first(seq__42591_42804__$1);
link_42812.parentNode.removeChild(link_42812);


var G__42814 = cljs.core.next(seq__42591_42804__$1);
var G__42815 = null;
var G__42816 = (0);
var G__42817 = (0);
seq__42591_42794 = G__42814;
chunk__42592_42795 = G__42815;
count__42593_42796 = G__42816;
i__42594_42797 = G__42817;
continue;
}
} else {
}
}
break;
}

var seq__42622_42819 = cljs.core.seq(paths);
var chunk__42623_42820 = null;
var count__42624_42821 = (0);
var i__42625_42822 = (0);
while(true){
if((i__42625_42822 < count__42624_42821)){
var path_42823 = chunk__42623_42820.cljs$core$IIndexed$_nth$arity$2(null, i__42625_42822);
head_42793.appendChild(portfolio.ui.css.create_css_link(path_42823));


var G__42824 = seq__42622_42819;
var G__42825 = chunk__42623_42820;
var G__42826 = count__42624_42821;
var G__42827 = (i__42625_42822 + (1));
seq__42622_42819 = G__42824;
chunk__42623_42820 = G__42825;
count__42624_42821 = G__42826;
i__42625_42822 = G__42827;
continue;
} else {
var temp__5823__auto___42828__$1 = cljs.core.seq(seq__42622_42819);
if(temp__5823__auto___42828__$1){
var seq__42622_42835__$1 = temp__5823__auto___42828__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42622_42835__$1)){
var c__5525__auto___42836 = cljs.core.chunk_first(seq__42622_42835__$1);
var G__42837 = cljs.core.chunk_rest(seq__42622_42835__$1);
var G__42838 = c__5525__auto___42836;
var G__42839 = cljs.core.count(c__5525__auto___42836);
var G__42840 = (0);
seq__42622_42819 = G__42837;
chunk__42623_42820 = G__42838;
count__42624_42821 = G__42839;
i__42625_42822 = G__42840;
continue;
} else {
var path_42842 = cljs.core.first(seq__42622_42835__$1);
head_42793.appendChild(portfolio.ui.css.create_css_link(path_42842));


var G__42844 = cljs.core.next(seq__42622_42835__$1);
var G__42845 = null;
var G__42846 = (0);
var G__42847 = (0);
seq__42622_42819 = G__42844;
chunk__42623_42820 = G__42845;
count__42624_42821 = G__42846;
i__42625_42822 = G__42847;
continue;
}
} else {
}
}
break;
}


var G__42848 = cljs.core.next(seq__42477__$1);
var G__42849 = null;
var G__42850 = (0);
var G__42851 = (0);
seq__42477 = G__42848;
chunk__42478 = G__42849;
count__42479 = G__42850;
i__42480 = G__42851;
continue;
}
} else {
return null;
}
}
break;
}
});

//# sourceMappingURL=portfolio.ui.css.js.map
