goog.provide('viewer.panels.home');
viewer.panels.home.mission_disabled_QMARK_ = (function viewer$panels$home$mission_disabled_QMARK_(id,missions){
var mission = cljs.core.get.cljs$core$IFn$_invoke$arity$2(missions,id);
var _BANG_disabled = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var seq__44624_44794 = cljs.core.seq(new cljs.core.Keyword(null,"requires","requires",-1201390927).cljs$core$IFn$_invoke$arity$1(mission));
var chunk__44629_44795 = null;
var count__44630_44796 = (0);
var i__44631_44797 = (0);
while(true){
if((i__44631_44797 < count__44630_44796)){
var rm_id_44798 = chunk__44629_44795.cljs$core$IIndexed$_nth$arity$2(null, i__44631_44797);
if(cljs.core.not(new cljs.core.Keyword(null,"accomplished?","accomplished?",534381493).cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(missions,rm_id_44798)))){
cljs.core.reset_BANG_(_BANG_disabled,true);
} else {
}


var G__44799 = seq__44624_44794;
var G__44800 = chunk__44629_44795;
var G__44801 = count__44630_44796;
var G__44802 = (i__44631_44797 + (1));
seq__44624_44794 = G__44799;
chunk__44629_44795 = G__44800;
count__44630_44796 = G__44801;
i__44631_44797 = G__44802;
continue;
} else {
var temp__5823__auto___44803 = cljs.core.seq(seq__44624_44794);
if(temp__5823__auto___44803){
var seq__44624_44804__$1 = temp__5823__auto___44803;
if(cljs.core.chunked_seq_QMARK_(seq__44624_44804__$1)){
var c__5525__auto___44807 = cljs.core.chunk_first(seq__44624_44804__$1);
var G__44808 = cljs.core.chunk_rest(seq__44624_44804__$1);
var G__44809 = c__5525__auto___44807;
var G__44810 = cljs.core.count(c__5525__auto___44807);
var G__44811 = (0);
seq__44624_44794 = G__44808;
chunk__44629_44795 = G__44809;
count__44630_44796 = G__44810;
i__44631_44797 = G__44811;
continue;
} else {
var rm_id_44812 = cljs.core.first(seq__44624_44804__$1);
if(cljs.core.not(new cljs.core.Keyword(null,"accomplished?","accomplished?",534381493).cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(missions,rm_id_44812)))){
cljs.core.reset_BANG_(_BANG_disabled,true);
} else {
}


var G__44814 = cljs.core.next(seq__44624_44804__$1);
var G__44815 = null;
var G__44816 = (0);
var G__44817 = (0);
seq__44624_44794 = G__44814;
chunk__44629_44795 = G__44815;
count__44630_44796 = G__44816;
i__44631_44797 = G__44817;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_disabled);
});
viewer.panels.home.home_panel = (function viewer$panels$home$home_panel(){
var campaign_details = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.subs","campaign-details","viewer.subs/campaign-details",1182377045)], null)));
var missions = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.subs","missions","viewer.subs/missions",564838062)], null)));
var latest_enabled_mission_id = (function (){var _BANG_latest_id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var seq__44708_44818 = cljs.core.seq(missions);
var chunk__44709_44819 = null;
var count__44710_44820 = (0);
var i__44711_44821 = (0);
while(true){
if((i__44711_44821 < count__44710_44820)){
var vec__44724_44822 = chunk__44709_44819.cljs$core$IIndexed$_nth$arity$2(null, i__44711_44821);
var id_44823 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44724_44822,(0),null);
var mission_44824 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44724_44822,(1),null);
if(cljs.core.not(viewer.panels.home.mission_disabled_QMARK_(id_44823,missions))){
cljs.core.reset_BANG_(_BANG_latest_id,id_44823);
} else {
}


var G__44825 = seq__44708_44818;
var G__44826 = chunk__44709_44819;
var G__44827 = count__44710_44820;
var G__44828 = (i__44711_44821 + (1));
seq__44708_44818 = G__44825;
chunk__44709_44819 = G__44826;
count__44710_44820 = G__44827;
i__44711_44821 = G__44828;
continue;
} else {
var temp__5823__auto___44829 = cljs.core.seq(seq__44708_44818);
if(temp__5823__auto___44829){
var seq__44708_44830__$1 = temp__5823__auto___44829;
if(cljs.core.chunked_seq_QMARK_(seq__44708_44830__$1)){
var c__5525__auto___44831 = cljs.core.chunk_first(seq__44708_44830__$1);
var G__44832 = cljs.core.chunk_rest(seq__44708_44830__$1);
var G__44833 = c__5525__auto___44831;
var G__44834 = cljs.core.count(c__5525__auto___44831);
var G__44835 = (0);
seq__44708_44818 = G__44832;
chunk__44709_44819 = G__44833;
count__44710_44820 = G__44834;
i__44711_44821 = G__44835;
continue;
} else {
var vec__44741_44836 = cljs.core.first(seq__44708_44830__$1);
var id_44837 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44741_44836,(0),null);
var mission_44838 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44741_44836,(1),null);
if(cljs.core.not(viewer.panels.home.mission_disabled_QMARK_(id_44837,missions))){
cljs.core.reset_BANG_(_BANG_latest_id,id_44837);
} else {
}


var G__44839 = cljs.core.next(seq__44708_44830__$1);
var G__44840 = null;
var G__44841 = (0);
var G__44842 = (0);
seq__44708_44818 = G__44839;
chunk__44709_44819 = G__44840;
count__44710_44820 = G__44841;
i__44711_44821 = G__44842;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_latest_id);
})();
var fbs = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.subs","ship-fbs","viewer.subs/ship-fbs",-1028106124)], null)));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.ui.header.header], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.container","div.container",72419955),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card.bg-primary-subtle.p-2.m-3.opacity-75.pt-1","div.card.bg-primary-subtle.p-2.m-3.opacity-75.pt-1",1529875735),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-header.pb-1.text-center","div.card-header.pb-1.text-center",-828265563),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.col-2","div.col-2",-1787809207)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.col-8.pt-1","div.col-8.pt-1",675098882),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h4","h4",2004862993),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(campaign_details)], null)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.col-2","div.col-2",-1787809207)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-body.pb-1.text-center","div.card-body.pb-1.text-center",-1464064261),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.text-center","div.text-center",921869624),(cljs.core.truth_(window.matchMedia("(any-pointer: coarse)").matches)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.mt-0","div.mt-0",2058156895),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn.btn-link.text-primary","button.btn.btn-link.text-primary",-1631157629),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","calibrate-clicked","viewer.events/calibrate-clicked",-1651299099)], null));
})], null),"Calibrate controls"], null)], null):null),(function (){var iter__5480__auto__ = (function viewer$panels$home$home_panel_$_iter__44747(s__44748){
return (new cljs.core.LazySeq(null,(function (){
var s__44748__$1 = s__44748;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__44748__$1);
if(temp__5823__auto__){
var s__44748__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__44748__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__44748__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__44750 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__44749 = (0);
while(true){
if((i__44749 < size__5479__auto__)){
var vec__44755 = cljs.core._nth(c__5478__auto__,i__44749);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44755,(0),null);
var mission = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44755,(1),null);
cljs.core.chunk_append(b__44750,(function (){var disabled_QMARK_ = viewer.panels.home.mission_disabled_QMARK_(id,missions);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.mb-3","div.mb-3",2018571275),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card.p-2.m-3","div.card.p-2.m-3",-421721791),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id,latest_enabled_mission_id))?"latest":null),new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_(disabled_QMARK_)?"bg-primary-subtle":"bg-light"),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"scroll-margin-top","scroll-margin-top",-865068645),"36px"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-header.pb-1.text-center","div.card-header.pb-1.text-center",-828265563),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h5","h5",-1829156625),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(mission)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-body.pb-1.text-center","div.card-body.pb-1.text-center",-1464064261),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(mission)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),["Time Limit: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"time-limit","time-limit",1828903994).cljs$core$IFn$_invoke$arity$1(mission))].join('')], null),(cljs.core.truth_(new cljs.core.Keyword(null,"best-time","best-time",-1117112453).cljs$core$IFn$_invoke$arity$1(mission))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),["Best time: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((new cljs.core.Keyword(null,"best-time","best-time",-1117112453).cljs$core$IFn$_invoke$arity$1(mission) | (0)))].join('')], null):null),(cljs.core.truth_(disabled_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"(Mission not yet available)"], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn.btn-secondary","button.btn.btn-secondary",-2100184270),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__44749,disabled_QMARK_,vec__44755,id,mission,c__5478__auto__,size__5479__auto__,b__44750,s__44748__$2,temp__5823__auto__,campaign_details,missions,latest_enabled_mission_id,fbs){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","mission-selected","viewer.events/mission-selected",939465966),id], null));
});})(i__44749,disabled_QMARK_,vec__44755,id,mission,c__5478__auto__,size__5479__auto__,b__44750,s__44748__$2,temp__5823__auto__,campaign_details,missions,latest_enabled_mission_id,fbs))
], null),"Launch"], null))], null)], null)], null);
})());

var G__44867 = (i__44749 + (1));
i__44749 = G__44867;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__44750),viewer$panels$home$home_panel_$_iter__44747(cljs.core.chunk_rest(s__44748__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__44750),null);
}
} else {
var vec__44761 = cljs.core.first(s__44748__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44761,(0),null);
var mission = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44761,(1),null);
return cljs.core.cons((function (){var disabled_QMARK_ = viewer.panels.home.mission_disabled_QMARK_(id,missions);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.mb-3","div.mb-3",2018571275),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card.p-2.m-3","div.card.p-2.m-3",-421721791),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id,latest_enabled_mission_id))?"latest":null),new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_(disabled_QMARK_)?"bg-primary-subtle":"bg-light"),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"scroll-margin-top","scroll-margin-top",-865068645),"36px"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-header.pb-1.text-center","div.card-header.pb-1.text-center",-828265563),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h5","h5",-1829156625),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(mission)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-body.pb-1.text-center","div.card-body.pb-1.text-center",-1464064261),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(mission)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),["Time Limit: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"time-limit","time-limit",1828903994).cljs$core$IFn$_invoke$arity$1(mission))].join('')], null),(cljs.core.truth_(new cljs.core.Keyword(null,"best-time","best-time",-1117112453).cljs$core$IFn$_invoke$arity$1(mission))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),["Best time: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((new cljs.core.Keyword(null,"best-time","best-time",-1117112453).cljs$core$IFn$_invoke$arity$1(mission) | (0)))].join('')], null):null),(cljs.core.truth_(disabled_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"(Mission not yet available)"], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn.btn-secondary","button.btn.btn-secondary",-2100184270),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (disabled_QMARK_,vec__44761,id,mission,s__44748__$2,temp__5823__auto__,campaign_details,missions,latest_enabled_mission_id,fbs){
return (function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","mission-selected","viewer.events/mission-selected",939465966),id], null));
});})(disabled_QMARK_,vec__44761,id,mission,s__44748__$2,temp__5823__auto__,campaign_details,missions,latest_enabled_mission_id,fbs))
], null),"Launch"], null))], null)], null)], null);
})(),viewer$panels$home$home_panel_$_iter__44747(cljs.core.rest(s__44748__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(missions);
})()], null)], null)], null)], null)], null);
});

//# sourceMappingURL=viewer.panels.home.js.map
