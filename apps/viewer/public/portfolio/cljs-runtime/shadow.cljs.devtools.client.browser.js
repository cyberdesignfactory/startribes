goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___43494 = arguments.length;
var i__5727__auto___43495 = (0);
while(true){
if((i__5727__auto___43495 < len__5726__auto___43494)){
args__5732__auto__.push((arguments[i__5727__auto___43495]));

var G__43496 = (i__5727__auto___43495 + (1));
i__5727__auto___43495 = G__43496;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq42507){
var G__42508 = cljs.core.first(seq42507);
var seq42507__$1 = cljs.core.next(seq42507);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42508,seq42507__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__42526 = cljs.core.seq(sources);
var chunk__42527 = null;
var count__42528 = (0);
var i__42529 = (0);
while(true){
if((i__42529 < count__42528)){
var map__42562 = chunk__42527.cljs$core$IIndexed$_nth$arity$2(null, i__42529);
var map__42562__$1 = cljs.core.__destructure_map(map__42562);
var src = map__42562__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42562__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42562__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42562__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42562__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e42568){var e_43500 = e42568;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_43500);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_43500.message)].join('')));
}

var G__43501 = seq__42526;
var G__43502 = chunk__42527;
var G__43503 = count__42528;
var G__43504 = (i__42529 + (1));
seq__42526 = G__43501;
chunk__42527 = G__43502;
count__42528 = G__43503;
i__42529 = G__43504;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42526);
if(temp__5823__auto__){
var seq__42526__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42526__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42526__$1);
var G__43505 = cljs.core.chunk_rest(seq__42526__$1);
var G__43506 = c__5525__auto__;
var G__43507 = cljs.core.count(c__5525__auto__);
var G__43508 = (0);
seq__42526 = G__43505;
chunk__42527 = G__43506;
count__42528 = G__43507;
i__42529 = G__43508;
continue;
} else {
var map__42572 = cljs.core.first(seq__42526__$1);
var map__42572__$1 = cljs.core.__destructure_map(map__42572);
var src = map__42572__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42572__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42572__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42572__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42572__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e42577){var e_43509 = e42577;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_43509);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_43509.message)].join('')));
}

var G__43511 = cljs.core.next(seq__42526__$1);
var G__43512 = null;
var G__43513 = (0);
var G__43514 = (0);
seq__42526 = G__43511;
chunk__42527 = G__43512;
count__42528 = G__43513;
i__42529 = G__43514;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (){
return shadow.cljs.devtools.client.browser.do_js_load(sources);
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__42584 = cljs.core.seq(js_requires);
var chunk__42585 = null;
var count__42586 = (0);
var i__42587 = (0);
while(true){
if((i__42587 < count__42586)){
var js_ns = chunk__42585.cljs$core$IIndexed$_nth$arity$2(null, i__42587);
var require_str_43519 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_43519);


var G__43521 = seq__42584;
var G__43522 = chunk__42585;
var G__43523 = count__42586;
var G__43524 = (i__42587 + (1));
seq__42584 = G__43521;
chunk__42585 = G__43522;
count__42586 = G__43523;
i__42587 = G__43524;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42584);
if(temp__5823__auto__){
var seq__42584__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42584__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42584__$1);
var G__43525 = cljs.core.chunk_rest(seq__42584__$1);
var G__43526 = c__5525__auto__;
var G__43527 = cljs.core.count(c__5525__auto__);
var G__43528 = (0);
seq__42584 = G__43525;
chunk__42585 = G__43526;
count__42586 = G__43527;
i__42587 = G__43528;
continue;
} else {
var js_ns = cljs.core.first(seq__42584__$1);
var require_str_43529 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_43529);


var G__43530 = cljs.core.next(seq__42584__$1);
var G__43531 = null;
var G__43532 = (0);
var G__43533 = (0);
seq__42584 = G__43530;
chunk__42585 = G__43531;
count__42586 = G__43532;
i__42587 = G__43533;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__42600){
var map__42601 = p__42600;
var map__42601__$1 = cljs.core.__destructure_map(map__42601);
var msg = map__42601__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42601__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42601__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42604(s__42605){
return (new cljs.core.LazySeq(null,(function (){
var s__42605__$1 = s__42605;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__42605__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var map__42616 = cljs.core.first(xs__6383__auto__);
var map__42616__$1 = cljs.core.__destructure_map(map__42616);
var src = map__42616__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42616__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42616__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__42605__$1,map__42616,map__42616__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42601,map__42601__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42604_$_iter__42606(s__42607){
return (new cljs.core.LazySeq(null,((function (s__42605__$1,map__42616,map__42616__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42601,map__42601__$1,msg,info,reload_info){
return (function (){
var s__42607__$1 = s__42607;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__42607__$1);
if(temp__5823__auto____$1){
var s__42607__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__42607__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__42607__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__42609 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__42608 = (0);
while(true){
if((i__42608 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__42608);
cljs.core.chunk_append(b__42609,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__43535 = (i__42608 + (1));
i__42608 = G__43535;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__42609),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42604_$_iter__42606(cljs.core.chunk_rest(s__42607__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__42609),null);
}
} else {
var warning = cljs.core.first(s__42607__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42604_$_iter__42606(cljs.core.rest(s__42607__$2)));
}
} else {
return null;
}
break;
}
});})(s__42605__$1,map__42616,map__42616__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42601,map__42601__$1,msg,info,reload_info))
,null,null));
});})(s__42605__$1,map__42616,map__42616__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42601,map__42601__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42604(cljs.core.rest(s__42605__$1)));
} else {
var G__43537 = cljs.core.rest(s__42605__$1);
s__42605__$1 = G__43537;
continue;
}
} else {
var G__43538 = cljs.core.rest(s__42605__$1);
s__42605__$1 = G__43538;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__42635_43539 = cljs.core.seq(warnings);
var chunk__42636_43540 = null;
var count__42637_43541 = (0);
var i__42638_43542 = (0);
while(true){
if((i__42638_43542 < count__42637_43541)){
var map__42645_43546 = chunk__42636_43540.cljs$core$IIndexed$_nth$arity$2(null, i__42638_43542);
var map__42645_43547__$1 = cljs.core.__destructure_map(map__42645_43546);
var w_43548 = map__42645_43547__$1;
var msg_43549__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42645_43547__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_43550 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42645_43547__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_43551 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42645_43547__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_43552 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42645_43547__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_43552)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_43550),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_43551),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_43549__$1)].join(''));


var G__43553 = seq__42635_43539;
var G__43554 = chunk__42636_43540;
var G__43555 = count__42637_43541;
var G__43556 = (i__42638_43542 + (1));
seq__42635_43539 = G__43553;
chunk__42636_43540 = G__43554;
count__42637_43541 = G__43555;
i__42638_43542 = G__43556;
continue;
} else {
var temp__5823__auto___43557 = cljs.core.seq(seq__42635_43539);
if(temp__5823__auto___43557){
var seq__42635_43558__$1 = temp__5823__auto___43557;
if(cljs.core.chunked_seq_QMARK_(seq__42635_43558__$1)){
var c__5525__auto___43559 = cljs.core.chunk_first(seq__42635_43558__$1);
var G__43560 = cljs.core.chunk_rest(seq__42635_43558__$1);
var G__43561 = c__5525__auto___43559;
var G__43562 = cljs.core.count(c__5525__auto___43559);
var G__43563 = (0);
seq__42635_43539 = G__43560;
chunk__42636_43540 = G__43561;
count__42637_43541 = G__43562;
i__42638_43542 = G__43563;
continue;
} else {
var map__42671_43564 = cljs.core.first(seq__42635_43558__$1);
var map__42671_43565__$1 = cljs.core.__destructure_map(map__42671_43564);
var w_43566 = map__42671_43565__$1;
var msg_43567__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42671_43565__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_43568 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42671_43565__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_43569 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42671_43565__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_43570 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42671_43565__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_43570)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_43568),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_43569),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_43567__$1)].join(''));


var G__43571 = cljs.core.next(seq__42635_43558__$1);
var G__43572 = null;
var G__43573 = (0);
var G__43574 = (0);
seq__42635_43539 = G__43571;
chunk__42636_43540 = G__43572;
count__42637_43541 = G__43573;
i__42638_43542 = G__43574;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__42598_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__42598_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return new$;
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__42740){
var map__42746 = p__42740;
var map__42746__$1 = cljs.core.__destructure_map(map__42746);
var msg = map__42746__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42746__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42746__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__42751 = cljs.core.seq(updates);
var chunk__42754 = null;
var count__42755 = (0);
var i__42756 = (0);
while(true){
if((i__42756 < count__42755)){
var path = chunk__42754.cljs$core$IIndexed$_nth$arity$2(null, i__42756);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__43214_43576 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__43218_43577 = null;
var count__43219_43578 = (0);
var i__43220_43579 = (0);
while(true){
if((i__43220_43579 < count__43219_43578)){
var node_43580 = chunk__43218_43577.cljs$core$IIndexed$_nth$arity$2(null, i__43220_43579);
if(cljs.core.not(node_43580.shadow$old)){
var path_match_43581 = shadow.cljs.devtools.client.browser.match_paths(node_43580.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43581)){
var new_link_43582 = (function (){var G__43280 = node_43580.cloneNode(true);
G__43280.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43581),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__43280;
})();
(node_43580.shadow$old = true);

(new_link_43582.onload = ((function (seq__43214_43576,chunk__43218_43577,count__43219_43578,i__43220_43579,seq__42751,chunk__42754,count__42755,i__42756,new_link_43582,path_match_43581,node_43580,path,map__42746,map__42746__$1,msg,updates,reload_info){
return (function (e){
var seq__43287_43587 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__43289_43588 = null;
var count__43290_43589 = (0);
var i__43291_43590 = (0);
while(true){
if((i__43291_43590 < count__43290_43589)){
var map__43301_43591 = chunk__43289_43588.cljs$core$IIndexed$_nth$arity$2(null, i__43291_43590);
var map__43301_43592__$1 = cljs.core.__destructure_map(map__43301_43591);
var task_43593 = map__43301_43592__$1;
var fn_str_43594 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43301_43592__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43595 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43301_43592__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43596 = goog.getObjectByName(fn_str_43594,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43595)].join(''));

(fn_obj_43596.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43596.cljs$core$IFn$_invoke$arity$2(path,new_link_43582) : fn_obj_43596.call(null, path,new_link_43582));


var G__43597 = seq__43287_43587;
var G__43598 = chunk__43289_43588;
var G__43599 = count__43290_43589;
var G__43600 = (i__43291_43590 + (1));
seq__43287_43587 = G__43597;
chunk__43289_43588 = G__43598;
count__43290_43589 = G__43599;
i__43291_43590 = G__43600;
continue;
} else {
var temp__5823__auto___43601 = cljs.core.seq(seq__43287_43587);
if(temp__5823__auto___43601){
var seq__43287_43603__$1 = temp__5823__auto___43601;
if(cljs.core.chunked_seq_QMARK_(seq__43287_43603__$1)){
var c__5525__auto___43604 = cljs.core.chunk_first(seq__43287_43603__$1);
var G__43605 = cljs.core.chunk_rest(seq__43287_43603__$1);
var G__43606 = c__5525__auto___43604;
var G__43607 = cljs.core.count(c__5525__auto___43604);
var G__43608 = (0);
seq__43287_43587 = G__43605;
chunk__43289_43588 = G__43606;
count__43290_43589 = G__43607;
i__43291_43590 = G__43608;
continue;
} else {
var map__43307_43609 = cljs.core.first(seq__43287_43603__$1);
var map__43307_43610__$1 = cljs.core.__destructure_map(map__43307_43609);
var task_43611 = map__43307_43610__$1;
var fn_str_43612 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43307_43610__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43613 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43307_43610__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43614 = goog.getObjectByName(fn_str_43612,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43613)].join(''));

(fn_obj_43614.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43614.cljs$core$IFn$_invoke$arity$2(path,new_link_43582) : fn_obj_43614.call(null, path,new_link_43582));


var G__43615 = cljs.core.next(seq__43287_43603__$1);
var G__43616 = null;
var G__43617 = (0);
var G__43618 = (0);
seq__43287_43587 = G__43615;
chunk__43289_43588 = G__43616;
count__43290_43589 = G__43617;
i__43291_43590 = G__43618;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43580);
});})(seq__43214_43576,chunk__43218_43577,count__43219_43578,i__43220_43579,seq__42751,chunk__42754,count__42755,i__42756,new_link_43582,path_match_43581,node_43580,path,map__42746,map__42746__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43581], 0));

goog.dom.insertSiblingAfter(new_link_43582,node_43580);


var G__43619 = seq__43214_43576;
var G__43620 = chunk__43218_43577;
var G__43621 = count__43219_43578;
var G__43622 = (i__43220_43579 + (1));
seq__43214_43576 = G__43619;
chunk__43218_43577 = G__43620;
count__43219_43578 = G__43621;
i__43220_43579 = G__43622;
continue;
} else {
var G__43623 = seq__43214_43576;
var G__43624 = chunk__43218_43577;
var G__43625 = count__43219_43578;
var G__43626 = (i__43220_43579 + (1));
seq__43214_43576 = G__43623;
chunk__43218_43577 = G__43624;
count__43219_43578 = G__43625;
i__43220_43579 = G__43626;
continue;
}
} else {
var G__43627 = seq__43214_43576;
var G__43628 = chunk__43218_43577;
var G__43629 = count__43219_43578;
var G__43630 = (i__43220_43579 + (1));
seq__43214_43576 = G__43627;
chunk__43218_43577 = G__43628;
count__43219_43578 = G__43629;
i__43220_43579 = G__43630;
continue;
}
} else {
var temp__5823__auto___43631 = cljs.core.seq(seq__43214_43576);
if(temp__5823__auto___43631){
var seq__43214_43632__$1 = temp__5823__auto___43631;
if(cljs.core.chunked_seq_QMARK_(seq__43214_43632__$1)){
var c__5525__auto___43633 = cljs.core.chunk_first(seq__43214_43632__$1);
var G__43634 = cljs.core.chunk_rest(seq__43214_43632__$1);
var G__43635 = c__5525__auto___43633;
var G__43636 = cljs.core.count(c__5525__auto___43633);
var G__43637 = (0);
seq__43214_43576 = G__43634;
chunk__43218_43577 = G__43635;
count__43219_43578 = G__43636;
i__43220_43579 = G__43637;
continue;
} else {
var node_43638 = cljs.core.first(seq__43214_43632__$1);
if(cljs.core.not(node_43638.shadow$old)){
var path_match_43639 = shadow.cljs.devtools.client.browser.match_paths(node_43638.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43639)){
var new_link_43640 = (function (){var G__43321 = node_43638.cloneNode(true);
G__43321.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43639),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__43321;
})();
(node_43638.shadow$old = true);

(new_link_43640.onload = ((function (seq__43214_43576,chunk__43218_43577,count__43219_43578,i__43220_43579,seq__42751,chunk__42754,count__42755,i__42756,new_link_43640,path_match_43639,node_43638,seq__43214_43632__$1,temp__5823__auto___43631,path,map__42746,map__42746__$1,msg,updates,reload_info){
return (function (e){
var seq__43322_43642 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__43324_43643 = null;
var count__43325_43644 = (0);
var i__43326_43645 = (0);
while(true){
if((i__43326_43645 < count__43325_43644)){
var map__43336_43646 = chunk__43324_43643.cljs$core$IIndexed$_nth$arity$2(null, i__43326_43645);
var map__43336_43647__$1 = cljs.core.__destructure_map(map__43336_43646);
var task_43648 = map__43336_43647__$1;
var fn_str_43649 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43336_43647__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43336_43647__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43651 = goog.getObjectByName(fn_str_43649,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43650)].join(''));

(fn_obj_43651.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43651.cljs$core$IFn$_invoke$arity$2(path,new_link_43640) : fn_obj_43651.call(null, path,new_link_43640));


var G__43652 = seq__43322_43642;
var G__43653 = chunk__43324_43643;
var G__43654 = count__43325_43644;
var G__43655 = (i__43326_43645 + (1));
seq__43322_43642 = G__43652;
chunk__43324_43643 = G__43653;
count__43325_43644 = G__43654;
i__43326_43645 = G__43655;
continue;
} else {
var temp__5823__auto___43656__$1 = cljs.core.seq(seq__43322_43642);
if(temp__5823__auto___43656__$1){
var seq__43322_43657__$1 = temp__5823__auto___43656__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43322_43657__$1)){
var c__5525__auto___43658 = cljs.core.chunk_first(seq__43322_43657__$1);
var G__43659 = cljs.core.chunk_rest(seq__43322_43657__$1);
var G__43660 = c__5525__auto___43658;
var G__43661 = cljs.core.count(c__5525__auto___43658);
var G__43662 = (0);
seq__43322_43642 = G__43659;
chunk__43324_43643 = G__43660;
count__43325_43644 = G__43661;
i__43326_43645 = G__43662;
continue;
} else {
var map__43337_43663 = cljs.core.first(seq__43322_43657__$1);
var map__43337_43664__$1 = cljs.core.__destructure_map(map__43337_43663);
var task_43665 = map__43337_43664__$1;
var fn_str_43666 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43337_43664__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43667 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43337_43664__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43668 = goog.getObjectByName(fn_str_43666,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43667)].join(''));

(fn_obj_43668.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43668.cljs$core$IFn$_invoke$arity$2(path,new_link_43640) : fn_obj_43668.call(null, path,new_link_43640));


var G__43669 = cljs.core.next(seq__43322_43657__$1);
var G__43670 = null;
var G__43671 = (0);
var G__43672 = (0);
seq__43322_43642 = G__43669;
chunk__43324_43643 = G__43670;
count__43325_43644 = G__43671;
i__43326_43645 = G__43672;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43638);
});})(seq__43214_43576,chunk__43218_43577,count__43219_43578,i__43220_43579,seq__42751,chunk__42754,count__42755,i__42756,new_link_43640,path_match_43639,node_43638,seq__43214_43632__$1,temp__5823__auto___43631,path,map__42746,map__42746__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43639], 0));

goog.dom.insertSiblingAfter(new_link_43640,node_43638);


var G__43674 = cljs.core.next(seq__43214_43632__$1);
var G__43675 = null;
var G__43676 = (0);
var G__43677 = (0);
seq__43214_43576 = G__43674;
chunk__43218_43577 = G__43675;
count__43219_43578 = G__43676;
i__43220_43579 = G__43677;
continue;
} else {
var G__43678 = cljs.core.next(seq__43214_43632__$1);
var G__43679 = null;
var G__43680 = (0);
var G__43681 = (0);
seq__43214_43576 = G__43678;
chunk__43218_43577 = G__43679;
count__43219_43578 = G__43680;
i__43220_43579 = G__43681;
continue;
}
} else {
var G__43682 = cljs.core.next(seq__43214_43632__$1);
var G__43683 = null;
var G__43684 = (0);
var G__43685 = (0);
seq__43214_43576 = G__43682;
chunk__43218_43577 = G__43683;
count__43219_43578 = G__43684;
i__43220_43579 = G__43685;
continue;
}
}
} else {
}
}
break;
}


var G__43686 = seq__42751;
var G__43687 = chunk__42754;
var G__43688 = count__42755;
var G__43689 = (i__42756 + (1));
seq__42751 = G__43686;
chunk__42754 = G__43687;
count__42755 = G__43688;
i__42756 = G__43689;
continue;
} else {
var G__43690 = seq__42751;
var G__43691 = chunk__42754;
var G__43692 = count__42755;
var G__43693 = (i__42756 + (1));
seq__42751 = G__43690;
chunk__42754 = G__43691;
count__42755 = G__43692;
i__42756 = G__43693;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42751);
if(temp__5823__auto__){
var seq__42751__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42751__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42751__$1);
var G__43694 = cljs.core.chunk_rest(seq__42751__$1);
var G__43695 = c__5525__auto__;
var G__43696 = cljs.core.count(c__5525__auto__);
var G__43697 = (0);
seq__42751 = G__43694;
chunk__42754 = G__43695;
count__42755 = G__43696;
i__42756 = G__43697;
continue;
} else {
var path = cljs.core.first(seq__42751__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__43339_43698 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__43343_43699 = null;
var count__43344_43700 = (0);
var i__43345_43701 = (0);
while(true){
if((i__43345_43701 < count__43344_43700)){
var node_43702 = chunk__43343_43699.cljs$core$IIndexed$_nth$arity$2(null, i__43345_43701);
if(cljs.core.not(node_43702.shadow$old)){
var path_match_43703 = shadow.cljs.devtools.client.browser.match_paths(node_43702.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43703)){
var new_link_43704 = (function (){var G__43400 = node_43702.cloneNode(true);
G__43400.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43703),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__43400;
})();
(node_43702.shadow$old = true);

(new_link_43704.onload = ((function (seq__43339_43698,chunk__43343_43699,count__43344_43700,i__43345_43701,seq__42751,chunk__42754,count__42755,i__42756,new_link_43704,path_match_43703,node_43702,path,seq__42751__$1,temp__5823__auto__,map__42746,map__42746__$1,msg,updates,reload_info){
return (function (e){
var seq__43407_43705 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__43409_43706 = null;
var count__43410_43707 = (0);
var i__43411_43708 = (0);
while(true){
if((i__43411_43708 < count__43410_43707)){
var map__43422_43709 = chunk__43409_43706.cljs$core$IIndexed$_nth$arity$2(null, i__43411_43708);
var map__43422_43710__$1 = cljs.core.__destructure_map(map__43422_43709);
var task_43711 = map__43422_43710__$1;
var fn_str_43712 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43422_43710__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43713 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43422_43710__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43715 = goog.getObjectByName(fn_str_43712,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43713)].join(''));

(fn_obj_43715.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43715.cljs$core$IFn$_invoke$arity$2(path,new_link_43704) : fn_obj_43715.call(null, path,new_link_43704));


var G__43716 = seq__43407_43705;
var G__43717 = chunk__43409_43706;
var G__43718 = count__43410_43707;
var G__43719 = (i__43411_43708 + (1));
seq__43407_43705 = G__43716;
chunk__43409_43706 = G__43717;
count__43410_43707 = G__43718;
i__43411_43708 = G__43719;
continue;
} else {
var temp__5823__auto___43720__$1 = cljs.core.seq(seq__43407_43705);
if(temp__5823__auto___43720__$1){
var seq__43407_43721__$1 = temp__5823__auto___43720__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43407_43721__$1)){
var c__5525__auto___43722 = cljs.core.chunk_first(seq__43407_43721__$1);
var G__43723 = cljs.core.chunk_rest(seq__43407_43721__$1);
var G__43724 = c__5525__auto___43722;
var G__43725 = cljs.core.count(c__5525__auto___43722);
var G__43726 = (0);
seq__43407_43705 = G__43723;
chunk__43409_43706 = G__43724;
count__43410_43707 = G__43725;
i__43411_43708 = G__43726;
continue;
} else {
var map__43425_43727 = cljs.core.first(seq__43407_43721__$1);
var map__43425_43728__$1 = cljs.core.__destructure_map(map__43425_43727);
var task_43729 = map__43425_43728__$1;
var fn_str_43730 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43425_43728__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43731 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43425_43728__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43732 = goog.getObjectByName(fn_str_43730,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43731)].join(''));

(fn_obj_43732.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43732.cljs$core$IFn$_invoke$arity$2(path,new_link_43704) : fn_obj_43732.call(null, path,new_link_43704));


var G__43733 = cljs.core.next(seq__43407_43721__$1);
var G__43734 = null;
var G__43735 = (0);
var G__43736 = (0);
seq__43407_43705 = G__43733;
chunk__43409_43706 = G__43734;
count__43410_43707 = G__43735;
i__43411_43708 = G__43736;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43702);
});})(seq__43339_43698,chunk__43343_43699,count__43344_43700,i__43345_43701,seq__42751,chunk__42754,count__42755,i__42756,new_link_43704,path_match_43703,node_43702,path,seq__42751__$1,temp__5823__auto__,map__42746,map__42746__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43703], 0));

goog.dom.insertSiblingAfter(new_link_43704,node_43702);


var G__43737 = seq__43339_43698;
var G__43738 = chunk__43343_43699;
var G__43739 = count__43344_43700;
var G__43740 = (i__43345_43701 + (1));
seq__43339_43698 = G__43737;
chunk__43343_43699 = G__43738;
count__43344_43700 = G__43739;
i__43345_43701 = G__43740;
continue;
} else {
var G__43741 = seq__43339_43698;
var G__43742 = chunk__43343_43699;
var G__43743 = count__43344_43700;
var G__43744 = (i__43345_43701 + (1));
seq__43339_43698 = G__43741;
chunk__43343_43699 = G__43742;
count__43344_43700 = G__43743;
i__43345_43701 = G__43744;
continue;
}
} else {
var G__43745 = seq__43339_43698;
var G__43746 = chunk__43343_43699;
var G__43747 = count__43344_43700;
var G__43748 = (i__43345_43701 + (1));
seq__43339_43698 = G__43745;
chunk__43343_43699 = G__43746;
count__43344_43700 = G__43747;
i__43345_43701 = G__43748;
continue;
}
} else {
var temp__5823__auto___43749__$1 = cljs.core.seq(seq__43339_43698);
if(temp__5823__auto___43749__$1){
var seq__43339_43750__$1 = temp__5823__auto___43749__$1;
if(cljs.core.chunked_seq_QMARK_(seq__43339_43750__$1)){
var c__5525__auto___43751 = cljs.core.chunk_first(seq__43339_43750__$1);
var G__43752 = cljs.core.chunk_rest(seq__43339_43750__$1);
var G__43753 = c__5525__auto___43751;
var G__43754 = cljs.core.count(c__5525__auto___43751);
var G__43755 = (0);
seq__43339_43698 = G__43752;
chunk__43343_43699 = G__43753;
count__43344_43700 = G__43754;
i__43345_43701 = G__43755;
continue;
} else {
var node_43756 = cljs.core.first(seq__43339_43750__$1);
if(cljs.core.not(node_43756.shadow$old)){
var path_match_43757 = shadow.cljs.devtools.client.browser.match_paths(node_43756.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43757)){
var new_link_43758 = (function (){var G__43429 = node_43756.cloneNode(true);
G__43429.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43757),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__43429;
})();
(node_43756.shadow$old = true);

(new_link_43758.onload = ((function (seq__43339_43698,chunk__43343_43699,count__43344_43700,i__43345_43701,seq__42751,chunk__42754,count__42755,i__42756,new_link_43758,path_match_43757,node_43756,seq__43339_43750__$1,temp__5823__auto___43749__$1,path,seq__42751__$1,temp__5823__auto__,map__42746,map__42746__$1,msg,updates,reload_info){
return (function (e){
var seq__43430_43759 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__43432_43760 = null;
var count__43433_43761 = (0);
var i__43434_43762 = (0);
while(true){
if((i__43434_43762 < count__43433_43761)){
var map__43441_43763 = chunk__43432_43760.cljs$core$IIndexed$_nth$arity$2(null, i__43434_43762);
var map__43441_43764__$1 = cljs.core.__destructure_map(map__43441_43763);
var task_43765 = map__43441_43764__$1;
var fn_str_43766 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43441_43764__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43767 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43441_43764__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43768 = goog.getObjectByName(fn_str_43766,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43767)].join(''));

(fn_obj_43768.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43768.cljs$core$IFn$_invoke$arity$2(path,new_link_43758) : fn_obj_43768.call(null, path,new_link_43758));


var G__43770 = seq__43430_43759;
var G__43771 = chunk__43432_43760;
var G__43772 = count__43433_43761;
var G__43773 = (i__43434_43762 + (1));
seq__43430_43759 = G__43770;
chunk__43432_43760 = G__43771;
count__43433_43761 = G__43772;
i__43434_43762 = G__43773;
continue;
} else {
var temp__5823__auto___43774__$2 = cljs.core.seq(seq__43430_43759);
if(temp__5823__auto___43774__$2){
var seq__43430_43775__$1 = temp__5823__auto___43774__$2;
if(cljs.core.chunked_seq_QMARK_(seq__43430_43775__$1)){
var c__5525__auto___43776 = cljs.core.chunk_first(seq__43430_43775__$1);
var G__43777 = cljs.core.chunk_rest(seq__43430_43775__$1);
var G__43778 = c__5525__auto___43776;
var G__43779 = cljs.core.count(c__5525__auto___43776);
var G__43780 = (0);
seq__43430_43759 = G__43777;
chunk__43432_43760 = G__43778;
count__43433_43761 = G__43779;
i__43434_43762 = G__43780;
continue;
} else {
var map__43447_43781 = cljs.core.first(seq__43430_43775__$1);
var map__43447_43782__$1 = cljs.core.__destructure_map(map__43447_43781);
var task_43783 = map__43447_43782__$1;
var fn_str_43784 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43447_43782__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43785 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43447_43782__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43787 = goog.getObjectByName(fn_str_43784,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43785)].join(''));

(fn_obj_43787.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43787.cljs$core$IFn$_invoke$arity$2(path,new_link_43758) : fn_obj_43787.call(null, path,new_link_43758));


var G__43788 = cljs.core.next(seq__43430_43775__$1);
var G__43789 = null;
var G__43790 = (0);
var G__43791 = (0);
seq__43430_43759 = G__43788;
chunk__43432_43760 = G__43789;
count__43433_43761 = G__43790;
i__43434_43762 = G__43791;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43756);
});})(seq__43339_43698,chunk__43343_43699,count__43344_43700,i__43345_43701,seq__42751,chunk__42754,count__42755,i__42756,new_link_43758,path_match_43757,node_43756,seq__43339_43750__$1,temp__5823__auto___43749__$1,path,seq__42751__$1,temp__5823__auto__,map__42746,map__42746__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43757], 0));

goog.dom.insertSiblingAfter(new_link_43758,node_43756);


var G__43792 = cljs.core.next(seq__43339_43750__$1);
var G__43793 = null;
var G__43794 = (0);
var G__43795 = (0);
seq__43339_43698 = G__43792;
chunk__43343_43699 = G__43793;
count__43344_43700 = G__43794;
i__43345_43701 = G__43795;
continue;
} else {
var G__43796 = cljs.core.next(seq__43339_43750__$1);
var G__43797 = null;
var G__43798 = (0);
var G__43799 = (0);
seq__43339_43698 = G__43796;
chunk__43343_43699 = G__43797;
count__43344_43700 = G__43798;
i__43345_43701 = G__43799;
continue;
}
} else {
var G__43800 = cljs.core.next(seq__43339_43750__$1);
var G__43801 = null;
var G__43802 = (0);
var G__43803 = (0);
seq__43339_43698 = G__43800;
chunk__43343_43699 = G__43801;
count__43344_43700 = G__43802;
i__43345_43701 = G__43803;
continue;
}
}
} else {
}
}
break;
}


var G__43804 = cljs.core.next(seq__42751__$1);
var G__43805 = null;
var G__43806 = (0);
var G__43807 = (0);
seq__42751 = G__43804;
chunk__42754 = G__43805;
count__42755 = G__43806;
i__42756 = G__43807;
continue;
} else {
var G__43808 = cljs.core.next(seq__42751__$1);
var G__43809 = null;
var G__43810 = (0);
var G__43811 = (0);
seq__42751 = G__43808;
chunk__42754 = G__43809;
count__42755 = G__43810;
i__42756 = G__43811;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$2 = (function (this$,code){
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(code);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$3 = (function (this$,ns,p__43455){
var map__43456 = p__43455;
var map__43456__$1 = cljs.core.__destructure_map(map__43456);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43456__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(js);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__43457,done,error){
var map__43458 = p__43457;
var map__43458__$1 = cljs.core.__destructure_map(map__43458);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43458__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null, ));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__43460,done,error){
var map__43461 = p__43460;
var map__43461__$1 = cljs.core.__destructure_map(map__43461);
var msg = map__43461__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43461__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43461__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43461__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__43463){
var map__43464 = p__43463;
var map__43464__$1 = cljs.core.__destructure_map(map__43464);
var src = map__43464__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43464__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__43466 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__43466) : done.call(null, G__43466));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__43467){
var map__43469 = p__43467;
var map__43469__$1 = cljs.core.__destructure_map(map__43469);
var msg__$1 = map__43469__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43469__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null, sources_to_load));
}catch (e43470){var ex = e43470;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null, ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__43474){
var map__43475 = p__43474;
var map__43475__$1 = cljs.core.__destructure_map(map__43475);
var env = map__43475__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43475__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__43484){
var map__43485 = p__43484;
var map__43485__$1 = cljs.core.__destructure_map(map__43485);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43485__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43485__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__43488){
var map__43489 = p__43488;
var map__43489__$1 = cljs.core.__destructure_map(map__43489);
var svc = map__43489__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43489__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
