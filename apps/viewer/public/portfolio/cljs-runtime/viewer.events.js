goog.provide('viewer.events');
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","initialize-db","viewer.events/initialize-db",1746277323),((day8.re_frame.tracing.is_trace_enabled_QMARK_())?(function (_,___$1){
var _PLUS_debux_dbg_opts_PLUS_ = null;
try{day8.re_frame.debux.common.util.send_form_BANG_(cljs.core.list(new cljs.core.Symbol(null,"fn-traced*","fn-traced*",-2067995546,null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.Symbol(null,"_","_",-1201019570,null)], null),new cljs.core.Symbol("db","default-db","db/default-db",-1149096552,null)));

var result__42251__auto__ = viewer.db.default_db;
day8.re_frame.debux.common.util.send_trace_BANG_(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"num-seen","num-seen",-1576518431),1,new cljs.core.Keyword(null,"syntax-order","syntax-order",-990682045),(1),new cljs.core.Keyword(null,"result","result",1415092211),result__42251__auto__,new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.Symbol("db","default-db","db/default-db",-1149096552,null),new cljs.core.Keyword(null,"indent-level","indent-level",-258835684),(0)], null));

return result__42251__auto__;
}catch (e44143){var e = e44143;
throw e;
}}):(function (_,___$1){
return viewer.db.default_db;
})));
viewer.events.limit = (function viewer$events$limit(amount){
var x__5087__auto__ = -1.0;
var y__5088__auto__ = (function (){var x__5090__auto__ = 1.0;
var y__5091__auto__ = amount;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
});
viewer.events.orientation_changed = (function viewer$events$orientation_changed(alpha,beta,gamma){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","set-orientation","viewer.events/set-orientation",1614691123),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"beta","beta",455605892),beta,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),alpha,new cljs.core.Keyword(null,"gamma","gamma",1883969687),gamma], null)], null));
});
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","initialize-touch-listener","viewer.events/initialize-touch-listener",-1491246652),(function (_,___$1){
window.addEventListener("touchstart",(function (e){
e.preventDefault();

var seq__44165 = cljs.core.seq(e.changedTouches);
var chunk__44166 = null;
var count__44167 = (0);
var i__44168 = (0);
while(true){
if((i__44168 < count__44167)){
var ct = chunk__44166.cljs$core$IIndexed$_nth$arity$2(null, i__44168);
if((ct.clientX > (window.innerWidth / (2)))){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"primary","primary",817773892),true], null));
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"secondary","secondary",-669381460),true], null));
}


var G__44644 = seq__44165;
var G__44645 = chunk__44166;
var G__44646 = count__44167;
var G__44647 = (i__44168 + (1));
seq__44165 = G__44644;
chunk__44166 = G__44645;
count__44167 = G__44646;
i__44168 = G__44647;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__44165);
if(temp__5823__auto__){
var seq__44165__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__44165__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__44165__$1);
var G__44648 = cljs.core.chunk_rest(seq__44165__$1);
var G__44649 = c__5525__auto__;
var G__44650 = cljs.core.count(c__5525__auto__);
var G__44651 = (0);
seq__44165 = G__44648;
chunk__44166 = G__44649;
count__44167 = G__44650;
i__44168 = G__44651;
continue;
} else {
var ct = cljs.core.first(seq__44165__$1);
if((ct.clientX > (window.innerWidth / (2)))){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"primary","primary",817773892),true], null));
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"secondary","secondary",-669381460),true], null));
}


var G__44652 = cljs.core.next(seq__44165__$1);
var G__44653 = null;
var G__44654 = (0);
var G__44655 = (0);
seq__44165 = G__44652;
chunk__44166 = G__44653;
count__44167 = G__44654;
i__44168 = G__44655;
continue;
}
} else {
return null;
}
}
break;
}
}));

return window.addEventListener("touchend",(function (e){
var seq__44199 = cljs.core.seq(e.changedTouches);
var chunk__44200 = null;
var count__44201 = (0);
var i__44202 = (0);
while(true){
if((i__44202 < count__44201)){
var ct = chunk__44200.cljs$core$IIndexed$_nth$arity$2(null, i__44202);
if((ct.clientX > (window.innerWidth / (2)))){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"primary","primary",817773892),false], null));
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"secondary","secondary",-669381460),false], null));
}


var G__44662 = seq__44199;
var G__44663 = chunk__44200;
var G__44664 = count__44201;
var G__44665 = (i__44202 + (1));
seq__44199 = G__44662;
chunk__44200 = G__44663;
count__44201 = G__44664;
i__44202 = G__44665;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__44199);
if(temp__5823__auto__){
var seq__44199__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__44199__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__44199__$1);
var G__44667 = cljs.core.chunk_rest(seq__44199__$1);
var G__44668 = c__5525__auto__;
var G__44669 = cljs.core.count(c__5525__auto__);
var G__44670 = (0);
seq__44199 = G__44667;
chunk__44200 = G__44668;
count__44201 = G__44669;
i__44202 = G__44670;
continue;
} else {
var ct = cljs.core.first(seq__44199__$1);
if((ct.clientX > (window.innerWidth / (2)))){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"primary","primary",817773892),false], null));
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),new cljs.core.Keyword(null,"secondary","secondary",-669381460),false], null));
}


var G__44678 = cljs.core.next(seq__44199__$1);
var G__44679 = null;
var G__44680 = (0);
var G__44685 = (0);
seq__44199 = G__44678;
chunk__44200 = G__44679;
count__44201 = G__44680;
i__44202 = G__44685;
continue;
}
} else {
return null;
}
}
break;
}
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","update-fbs","viewer.events/update-fbs",-81753486),(function (db,p__44222){
var vec__44225 = p__44222;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44225,(0),null);
var fb = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44225,(1),null);
var down_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44225,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ship-fbs","ship-fbs",52806909),fb], null),down_QMARK_);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","set-orientation","viewer.events/set-orientation",1614691123),(function (db,p__44229){
var vec__44230 = p__44229;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44230,(0),null);
var orientation = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44230,(1),null);
var calibrating_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"calibration","calibration",1895019353),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"panel-id","panel-id",2118466015)], null)));
var min_alpha = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-alpha","min-alpha",-1314286984)], null));
var max_alpha = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-alpha","max-alpha",-997290112)], null));
var min_beta = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-beta","min-beta",869701957)], null));
var max_beta = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-beta","max-beta",976404404)], null));
var min_gamma = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-gamma","min-gamma",43555424)], null));
var max_gamma = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-gamma","max-gamma",-309110114)], null));
var controls = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"thrust","thrust",651754168),viewer.events.limit((1.0 - (2.0 * ((new cljs.core.Keyword(null,"beta","beta",455605892).cljs$core$IFn$_invoke$arity$1(orientation) - min_beta) / (max_beta - min_beta))))),new cljs.core.Keyword(null,"rudder","rudder",1071257290),viewer.events.limit((-1.0 + (2.0 * ((new cljs.core.Keyword(null,"gamma","gamma",1883969687).cljs$core$IFn$_invoke$arity$1(orientation) - min_gamma) / (max_gamma - min_gamma)))))], null);
if(calibrating_QMARK_){
var min_alpha__$1 = (function (){var x__5090__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-alpha","min-alpha",-1314286984)], null));
var y__5091__auto__ = new cljs.core.Keyword(null,"alpha","alpha",-1574982441).cljs$core$IFn$_invoke$arity$1(orientation);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var max_alpha__$1 = (function (){var x__5087__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-alpha","max-alpha",-997290112)], null));
var y__5088__auto__ = new cljs.core.Keyword(null,"alpha","alpha",-1574982441).cljs$core$IFn$_invoke$arity$1(orientation);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var min_beta__$1 = (function (){var x__5090__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-beta","min-beta",869701957)], null));
var y__5091__auto__ = new cljs.core.Keyword(null,"beta","beta",455605892).cljs$core$IFn$_invoke$arity$1(orientation);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var max_beta__$1 = (function (){var x__5087__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-beta","max-beta",976404404)], null));
var y__5088__auto__ = new cljs.core.Keyword(null,"beta","beta",455605892).cljs$core$IFn$_invoke$arity$1(orientation);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var min_gamma__$1 = (function (){var x__5090__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-gamma","min-gamma",43555424)], null));
var y__5091__auto__ = new cljs.core.Keyword(null,"gamma","gamma",1883969687).cljs$core$IFn$_invoke$arity$1(orientation);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var max_gamma__$1 = (function (){var x__5087__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-gamma","max-gamma",-309110114)], null));
var y__5088__auto__ = new cljs.core.Keyword(null,"gamma","gamma",1883969687).cljs$core$IFn$_invoke$arity$1(orientation);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-alpha","min-alpha",-1314286984)], null),min_alpha__$1),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-alpha","max-alpha",-997290112)], null),max_alpha__$1),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-beta","min-beta",869701957)], null),min_beta__$1),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-beta","max-beta",976404404)], null),max_beta__$1),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"min-gamma","min-gamma",43555424)], null),min_gamma__$1),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.Keyword(null,"max-gamma","max-gamma",-309110114)], null),max_gamma__$1),new cljs.core.Keyword(null,"orientation","orientation",623557579),orientation),new cljs.core.Keyword(null,"ship-thrust","ship-thrust",-1732135404),new cljs.core.Keyword(null,"thrust","thrust",651754168).cljs$core$IFn$_invoke$arity$1(controls)),new cljs.core.Keyword(null,"ship-rudder","ship-rudder",1763190495),new cljs.core.Keyword(null,"rudder","rudder",1071257290).cljs$core$IFn$_invoke$arity$1(controls)),new cljs.core.Keyword(null,"ship-strafe","ship-strafe",-745543551),new cljs.core.Keyword(null,"strafe","strafe",-941299918).cljs$core$IFn$_invoke$arity$1(controls));
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"orientation","orientation",623557579),orientation),new cljs.core.Keyword(null,"ship-thrust","ship-thrust",-1732135404),new cljs.core.Keyword(null,"thrust","thrust",651754168).cljs$core$IFn$_invoke$arity$1(controls)),new cljs.core.Keyword(null,"ship-rudder","ship-rudder",1763190495),new cljs.core.Keyword(null,"rudder","rudder",1071257290).cljs$core$IFn$_invoke$arity$1(controls)),new cljs.core.Keyword(null,"ship-strafe","ship-strafe",-745543551),new cljs.core.Keyword(null,"strafe","strafe",-941299918).cljs$core$IFn$_invoke$arity$1(controls));
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","set-ship-thrust","viewer.events/set-ship-thrust",1698788466),(function (db,p__44266){
var vec__44267 = p__44266;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44267,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44267,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"ship-thrust","ship-thrust",-1732135404),value);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","set-ship-rudder","viewer.events/set-ship-rudder",-54185901),(function (db,p__44270){
var vec__44271 = p__44270;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44271,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44271,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"ship-rudder","ship-rudder",1763190495),value);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","set-ship-strafe","viewer.events/set-ship-strafe",-1029504415),(function (db,p__44288){
var vec__44289 = p__44288;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44289,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44289,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"ship-strafe","ship-strafe",-745543551),value);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","calibrate-clicked","viewer.events/calibrate-clicked",-1651299099),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"world","world",-418292623),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"colour","colour",2137094554),(16755251),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null),new cljs.core.Keyword(null,"rot","rot",757545242),0.0], null)], null)], null)], null),new cljs.core.Keyword(null,"terrain","terrain",704966005),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0)], null)], null)], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2((function (){var iter__5480__auto__ = (function viewer$events$iter__44296(s__44297){
return (new cljs.core.LazySeq(null,(function (){
var s__44297__$1 = s__44297;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__44297__$1);
if(temp__5823__auto__){
var s__44297__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__44297__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__44297__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__44299 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__44298 = (0);
while(true){
if((i__44298 < size__5479__auto__)){
var y = cljs.core._nth(c__5478__auto__,i__44298);
cljs.core.chunk_append(b__44299,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(-240),new cljs.core.Keyword(null,"y","y",-1757859776),y], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(80),new cljs.core.Keyword(null,"h","h",1109658740),(80)], null)], null)], null));

var G__44745 = (i__44298 + (1));
i__44298 = G__44745;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__44299),viewer$events$iter__44296(cljs.core.chunk_rest(s__44297__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__44299),null);
}
} else {
var y = cljs.core.first(s__44297__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(-240),new cljs.core.Keyword(null,"y","y",-1757859776),y], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(80),new cljs.core.Keyword(null,"h","h",1109658740),(80)], null)], null)], null),viewer$events$iter__44296(cljs.core.rest(s__44297__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$3((-680),(800),(160)));
})(),(function (){var iter__5480__auto__ = (function viewer$events$iter__44320(s__44321){
return (new cljs.core.LazySeq(null,(function (){
var s__44321__$1 = s__44321;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__44321__$1);
if(temp__5823__auto__){
var s__44321__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__44321__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__44321__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__44323 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__44322 = (0);
while(true){
if((i__44322 < size__5479__auto__)){
var y = cljs.core._nth(c__5478__auto__,i__44322);
cljs.core.chunk_append(b__44323,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(240),new cljs.core.Keyword(null,"y","y",-1757859776),y], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(80),new cljs.core.Keyword(null,"h","h",1109658740),(80)], null)], null)], null));

var G__44754 = (i__44322 + (1));
i__44322 = G__44754;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__44323),viewer$events$iter__44320(cljs.core.chunk_rest(s__44321__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__44323),null);
}
} else {
var y = cljs.core.first(s__44321__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"box","box",1530920394),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(240),new cljs.core.Keyword(null,"y","y",-1757859776),y], null),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(80),new cljs.core.Keyword(null,"h","h",1109658740),(80)], null)], null)], null),viewer$events$iter__44320(cljs.core.rest(s__44321__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$3((-600),(800),(160)));
})()))], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"panel-id","panel-id",2118466015)], null),new cljs.core.Keyword(null,"calibration","calibration",1895019353)),new cljs.core.Keyword(null,"calibration","calibration",1895019353),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"min-alpha","min-alpha",-1314286984),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"orientation","orientation",623557579),new cljs.core.Keyword(null,"alpha","alpha",-1574982441)], null)) - (16)),new cljs.core.Keyword(null,"max-alpha","max-alpha",-997290112),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"orientation","orientation",623557579),new cljs.core.Keyword(null,"alpha","alpha",-1574982441)], null)) + (16)),new cljs.core.Keyword(null,"min-beta","min-beta",869701957),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"orientation","orientation",623557579),new cljs.core.Keyword(null,"beta","beta",455605892)], null)) - (16)),new cljs.core.Keyword(null,"max-beta","max-beta",976404404),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"orientation","orientation",623557579),new cljs.core.Keyword(null,"beta","beta",455605892)], null)) + (16)),new cljs.core.Keyword(null,"min-gamma","min-gamma",43555424),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"orientation","orientation",623557579),new cljs.core.Keyword(null,"gamma","gamma",1883969687)], null)) - (16)),new cljs.core.Keyword(null,"max-gamma","max-gamma",-309110114),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"orientation","orientation",623557579),new cljs.core.Keyword(null,"gamma","gamma",1883969687)], null)) + (16))], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","request-orientation-permission","viewer.events/request-orientation-permission",-832650402),(function (_,___$1){
if((((typeof DeviceOrientationEvent !== 'undefined')) && (cljs.core.fn_QMARK_(DeviceOrientationEvent.requestPermission)))){
DeviceOrientationEvent.requestPermission();
} else {
}

return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","start-orientation-listener","viewer.events/start-orientation-listener",-1444388411)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","start-orientation-listener","viewer.events/start-orientation-listener",-1444388411),(function (_,___$1){
window.addEventListener("deviceorientation",(function (event){
return viewer.events.orientation_changed(event.alpha,event.beta,event.gamma);
}));

return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","begin-campaign-clicked","viewer.events/begin-campaign-clicked",-2006921471)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","permission-denied","viewer.events/permission-denied",-1196991509),(function (db,p__44460){
var vec__44463 = p__44460;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44463,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44463,(1),null);
alert("Permission denied");

return db;
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","begin-campaign-clicked","viewer.events/begin-campaign-clicked",-2006921471),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"panel-id","panel-id",2118466015)], null),new cljs.core.Keyword(null,"home","home",-74557309));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","campaign-clicked","viewer.events/campaign-clicked",-1762540535),(function (db,p__44472){
var vec__44473 = p__44472;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44473,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44473,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398),id);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","mission-selected","viewer.events/mission-selected",939465966),(function (db,p__44503){
var vec__44504 = p__44503;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44504,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44504,(1),null);
var t = (new Date()).getTime();
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"panel-id","panel-id",2118466015)], null),new cljs.core.Keyword(null,"mission","mission",1740288522)),new cljs.core.Keyword(null,"mission-id","mission-id",1232466132),id),new cljs.core.Keyword(null,"time-left","time-left",1628563223),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),id,new cljs.core.Keyword(null,"time-limit","time-limit",1828903994)], null))),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ship-fbs","ship-fbs",52806909),new cljs.core.Keyword(null,"primary","primary",817773892)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ship-fbs","ship-fbs",52806909),new cljs.core.Keyword(null,"secondary","secondary",-669381460)], null),false),new cljs.core.Keyword(null,"world","world",-418292623),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),id,new cljs.core.Keyword(null,"initial-world","initial-world",-1594518188)], null)));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","mission-accomplished","viewer.events/mission-accomplished",-819781081),(function (db,p__44524){
var vec__44528 = p__44524;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44528,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44528,(1),null);
var time_limit = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),id,new cljs.core.Keyword(null,"time-limit","time-limit",1828903994)], null));
var time_taken = (time_limit - new cljs.core.Keyword(null,"time-left","time-left",1628563223).cljs$core$IFn$_invoke$arity$1(db));
return cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"panel-id","panel-id",2118466015)], null),new cljs.core.Keyword(null,"accomplished","accomplished",-2131455118)),new cljs.core.Keyword(null,"world","world",-418292623)),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),id,new cljs.core.Keyword(null,"accomplished?","accomplished?",534381493)], null),true),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),id,new cljs.core.Keyword(null,"most-recent-time","most-recent-time",779516479)], null),time_taken),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),id,new cljs.core.Keyword(null,"best-time","best-time",-1117112453)], null),(function (current_best_time){
if(((cljs.core.not(current_best_time)) || ((time_taken < current_best_time)))){
return time_taken;
} else {
return current_best_time;
}
})),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"time-left","time-left",1628563223)], null),null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","mission-failed","viewer.events/mission-failed",1502499595),(function (db,p__44533){
var vec__44534 = p__44533;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44534,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44534,(1),null);
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"panel-id","panel-id",2118466015)], null),new cljs.core.Keyword(null,"failed","failed",-1397425762)),new cljs.core.Keyword(null,"world","world",-418292623));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","game-continued","viewer.events/game-continued",113877910),(function (p__44537,p__44538){
var map__44539 = p__44537;
var map__44539__$1 = cljs.core.__destructure_map(map__44539);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44539__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__44540 = p__44538;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44540,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44540,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.Keyword(null,"mission-id","mission-id",1232466132)),new cljs.core.Keyword(null,"mission","mission",1740288522)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),new cljs.core.Keyword(null,"panel-id","panel-id",2118466015)], null),new cljs.core.Keyword(null,"home","home",-74557309)),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","scroll-to-latest-mission","viewer.events/scroll-to-latest-mission",-1437403016)], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","scroll-to-latest-mission","viewer.events/scroll-to-latest-mission",-1437403016),(function (db,_){
setTimeout((function (){
var el = document.getElementById("latest");
if(cljs.core.truth_(el)){
return el.scrollIntoView();
} else {
return null;
}
}),(200));

return db;
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("viewer.events","game-cycle","viewer.events/game-cycle",1280325604),(function (db,p__44547){
var vec__44548 = p__44547;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44548,(0),null);
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44548,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"world","world",-418292623).cljs$core$IFn$_invoke$arity$1(db))){
var mission_id = new cljs.core.Keyword(null,"mission-id","mission-id",1232466132).cljs$core$IFn$_invoke$arity$1(db);
if(cljs.core.truth_(mission_id)){
if(cljs.core.truth_((function (){var G__44553 = new cljs.core.Keyword(null,"world","world",-418292623).cljs$core$IFn$_invoke$arity$1(db);
var fexpr__44552 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),mission_id,new cljs.core.Keyword(null,"success-fn","success-fn",-506864067)], null));
return (fexpr__44552.cljs$core$IFn$_invoke$arity$1 ? fexpr__44552.cljs$core$IFn$_invoke$arity$1(G__44553) : fexpr__44552.call(null, G__44553));
})())){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","mission-accomplished","viewer.events/mission-accomplished",-819781081),mission_id], null));
} else {
}

if(cljs.core.truth_((function (){var and__5000__auto__ = cljs.core.fn_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),mission_id,new cljs.core.Keyword(null,"failure-fn","failure-fn",247255060)], null)));
if(and__5000__auto__){
var G__44555 = new cljs.core.Keyword(null,"world","world",-418292623).cljs$core$IFn$_invoke$arity$1(db);
var fexpr__44554 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"campaigns","campaigns",-1931854575),new cljs.core.Keyword(null,"campaign-id","campaign-id",578914398).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"missions","missions",2065000991),mission_id,new cljs.core.Keyword(null,"failure-fn","failure-fn",247255060)], null));
return (fexpr__44554.cljs$core$IFn$_invoke$arity$1 ? fexpr__44554.cljs$core$IFn$_invoke$arity$1(G__44555) : fexpr__44554.call(null, G__44555));
} else {
return and__5000__auto__;
}
})())){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","mission-failed","viewer.events/mission-failed",1502499595),mission_id], null));
} else {
}

if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"world","world",-418292623),new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null)))){
} else {
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","mission-failed","viewer.events/mission-failed",1502499595),mission_id], null));
}

if((new cljs.core.Keyword(null,"time-left","time-left",1628563223).cljs$core$IFn$_invoke$arity$1(db) < (0))){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("viewer.events","mission-failed","viewer.events/mission-failed",1502499595),mission_id], null));
} else {
}
} else {
}

return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"time-left","time-left",1628563223),(function (p1__44543_SHARP_){
return (p1__44543_SHARP_ - 0.01);
})),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"world","world",-418292623),new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"fbs","fbs",-1138672187),new cljs.core.Keyword(null,"primary","primary",817773892)], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ship-fbs","ship-fbs",52806909),new cljs.core.Keyword(null,"primary","primary",817773892)], null))),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"world","world",-418292623),new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"fbs","fbs",-1138672187),new cljs.core.Keyword(null,"secondary","secondary",-669381460)], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ship-fbs","ship-fbs",52806909),new cljs.core.Keyword(null,"secondary","secondary",-669381460)], null))),new cljs.core.Keyword(null,"world","world",-418292623),(function (p1__44546_SHARP_){
return game.cycle.game_cycle(p1__44546_SHARP_,t,new cljs.core.Keyword(null,"ship-thrust","ship-thrust",-1732135404).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"ship-rudder","ship-rudder",1763190495).cljs$core$IFn$_invoke$arity$1(db),new cljs.core.Keyword(null,"ship-strafe","ship-strafe",-745543551).cljs$core$IFn$_invoke$arity$1(db));
}));
} else {
return db;
}
}));

//# sourceMappingURL=viewer.events.js.map
