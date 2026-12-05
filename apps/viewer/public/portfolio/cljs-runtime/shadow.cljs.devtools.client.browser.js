goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___42976 = arguments.length;
var i__5727__auto___42977 = (0);
while(true){
if((i__5727__auto___42977 < len__5726__auto___42976)){
args__5732__auto__.push((arguments[i__5727__auto___42977]));

var G__42978 = (i__5727__auto___42977 + (1));
i__5727__auto___42977 = G__42978;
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
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq42591){
var G__42592 = cljs.core.first(seq42591);
var seq42591__$1 = cljs.core.next(seq42591);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42592,seq42591__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__42596 = cljs.core.seq(sources);
var chunk__42597 = null;
var count__42598 = (0);
var i__42599 = (0);
while(true){
if((i__42599 < count__42598)){
var map__42609 = chunk__42597.cljs$core$IIndexed$_nth$arity$2(null, i__42599);
var map__42609__$1 = cljs.core.__destructure_map(map__42609);
var src = map__42609__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42609__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42609__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42609__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42609__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e42610){var e_42979 = e42610;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_42979);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_42979.message)].join('')));
}

var G__42982 = seq__42596;
var G__42983 = chunk__42597;
var G__42984 = count__42598;
var G__42985 = (i__42599 + (1));
seq__42596 = G__42982;
chunk__42597 = G__42983;
count__42598 = G__42984;
i__42599 = G__42985;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42596);
if(temp__5823__auto__){
var seq__42596__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42596__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42596__$1);
var G__42986 = cljs.core.chunk_rest(seq__42596__$1);
var G__42987 = c__5525__auto__;
var G__42988 = cljs.core.count(c__5525__auto__);
var G__42989 = (0);
seq__42596 = G__42986;
chunk__42597 = G__42987;
count__42598 = G__42988;
i__42599 = G__42989;
continue;
} else {
var map__42611 = cljs.core.first(seq__42596__$1);
var map__42611__$1 = cljs.core.__destructure_map(map__42611);
var src = map__42611__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42611__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42611__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42611__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42611__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e42612){var e_42990 = e42612;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_42990);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_42990.message)].join('')));
}

var G__42991 = cljs.core.next(seq__42596__$1);
var G__42992 = null;
var G__42993 = (0);
var G__42994 = (0);
seq__42596 = G__42991;
chunk__42597 = G__42992;
count__42598 = G__42993;
i__42599 = G__42994;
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
var seq__42615 = cljs.core.seq(js_requires);
var chunk__42616 = null;
var count__42617 = (0);
var i__42618 = (0);
while(true){
if((i__42618 < count__42617)){
var js_ns = chunk__42616.cljs$core$IIndexed$_nth$arity$2(null, i__42618);
var require_str_42995 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_42995);


var G__42996 = seq__42615;
var G__42997 = chunk__42616;
var G__42998 = count__42617;
var G__42999 = (i__42618 + (1));
seq__42615 = G__42996;
chunk__42616 = G__42997;
count__42617 = G__42998;
i__42618 = G__42999;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42615);
if(temp__5823__auto__){
var seq__42615__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42615__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42615__$1);
var G__43001 = cljs.core.chunk_rest(seq__42615__$1);
var G__43002 = c__5525__auto__;
var G__43003 = cljs.core.count(c__5525__auto__);
var G__43004 = (0);
seq__42615 = G__43001;
chunk__42616 = G__43002;
count__42617 = G__43003;
i__42618 = G__43004;
continue;
} else {
var js_ns = cljs.core.first(seq__42615__$1);
var require_str_43005 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_43005);


var G__43006 = cljs.core.next(seq__42615__$1);
var G__43007 = null;
var G__43008 = (0);
var G__43009 = (0);
seq__42615 = G__43006;
chunk__42616 = G__43007;
count__42617 = G__43008;
i__42618 = G__43009;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__42623){
var map__42624 = p__42623;
var map__42624__$1 = cljs.core.__destructure_map(map__42624);
var msg = map__42624__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42624__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42624__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42625(s__42626){
return (new cljs.core.LazySeq(null,(function (){
var s__42626__$1 = s__42626;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__42626__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var map__42631 = cljs.core.first(xs__6383__auto__);
var map__42631__$1 = cljs.core.__destructure_map(map__42631);
var src = map__42631__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42631__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42631__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__42626__$1,map__42631,map__42631__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42624,map__42624__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42625_$_iter__42627(s__42628){
return (new cljs.core.LazySeq(null,((function (s__42626__$1,map__42631,map__42631__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42624,map__42624__$1,msg,info,reload_info){
return (function (){
var s__42628__$1 = s__42628;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__42628__$1);
if(temp__5823__auto____$1){
var s__42628__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__42628__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__42628__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__42630 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__42629 = (0);
while(true){
if((i__42629 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__42629);
cljs.core.chunk_append(b__42630,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__43013 = (i__42629 + (1));
i__42629 = G__43013;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__42630),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42625_$_iter__42627(cljs.core.chunk_rest(s__42628__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__42630),null);
}
} else {
var warning = cljs.core.first(s__42628__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42625_$_iter__42627(cljs.core.rest(s__42628__$2)));
}
} else {
return null;
}
break;
}
});})(s__42626__$1,map__42631,map__42631__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42624,map__42624__$1,msg,info,reload_info))
,null,null));
});})(s__42626__$1,map__42631,map__42631__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__42624,map__42624__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__42625(cljs.core.rest(s__42626__$1)));
} else {
var G__43014 = cljs.core.rest(s__42626__$1);
s__42626__$1 = G__43014;
continue;
}
} else {
var G__43015 = cljs.core.rest(s__42626__$1);
s__42626__$1 = G__43015;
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
var seq__42634_43016 = cljs.core.seq(warnings);
var chunk__42635_43017 = null;
var count__42636_43018 = (0);
var i__42637_43019 = (0);
while(true){
if((i__42637_43019 < count__42636_43018)){
var map__42640_43020 = chunk__42635_43017.cljs$core$IIndexed$_nth$arity$2(null, i__42637_43019);
var map__42640_43021__$1 = cljs.core.__destructure_map(map__42640_43020);
var w_43022 = map__42640_43021__$1;
var msg_43023__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42640_43021__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_43024 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42640_43021__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_43025 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42640_43021__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_43026 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42640_43021__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_43026)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_43024),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_43025),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_43023__$1)].join(''));


var G__43027 = seq__42634_43016;
var G__43028 = chunk__42635_43017;
var G__43029 = count__42636_43018;
var G__43030 = (i__42637_43019 + (1));
seq__42634_43016 = G__43027;
chunk__42635_43017 = G__43028;
count__42636_43018 = G__43029;
i__42637_43019 = G__43030;
continue;
} else {
var temp__5823__auto___43031 = cljs.core.seq(seq__42634_43016);
if(temp__5823__auto___43031){
var seq__42634_43032__$1 = temp__5823__auto___43031;
if(cljs.core.chunked_seq_QMARK_(seq__42634_43032__$1)){
var c__5525__auto___43033 = cljs.core.chunk_first(seq__42634_43032__$1);
var G__43034 = cljs.core.chunk_rest(seq__42634_43032__$1);
var G__43035 = c__5525__auto___43033;
var G__43036 = cljs.core.count(c__5525__auto___43033);
var G__43037 = (0);
seq__42634_43016 = G__43034;
chunk__42635_43017 = G__43035;
count__42636_43018 = G__43036;
i__42637_43019 = G__43037;
continue;
} else {
var map__42641_43038 = cljs.core.first(seq__42634_43032__$1);
var map__42641_43039__$1 = cljs.core.__destructure_map(map__42641_43038);
var w_43040 = map__42641_43039__$1;
var msg_43041__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42641_43039__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_43042 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42641_43039__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_43043 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42641_43039__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_43044 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42641_43039__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_43044)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_43042),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_43043),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_43041__$1)].join(''));


var G__43045 = cljs.core.next(seq__42634_43032__$1);
var G__43046 = null;
var G__43047 = (0);
var G__43048 = (0);
seq__42634_43016 = G__43045;
chunk__42635_43017 = G__43046;
count__42636_43018 = G__43047;
i__42637_43019 = G__43048;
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

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__42622_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__42622_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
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
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__42644){
var map__42645 = p__42644;
var map__42645__$1 = cljs.core.__destructure_map(map__42645);
var msg = map__42645__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42645__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42645__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__42646 = cljs.core.seq(updates);
var chunk__42648 = null;
var count__42649 = (0);
var i__42650 = (0);
while(true){
if((i__42650 < count__42649)){
var path = chunk__42648.cljs$core$IIndexed$_nth$arity$2(null, i__42650);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__42814_43067 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__42818_43068 = null;
var count__42819_43069 = (0);
var i__42820_43070 = (0);
while(true){
if((i__42820_43070 < count__42819_43069)){
var node_43072 = chunk__42818_43068.cljs$core$IIndexed$_nth$arity$2(null, i__42820_43070);
if(cljs.core.not(node_43072.shadow$old)){
var path_match_43073 = shadow.cljs.devtools.client.browser.match_paths(node_43072.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43073)){
var new_link_43075 = (function (){var G__42848 = node_43072.cloneNode(true);
G__42848.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43073),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__42848;
})();
(node_43072.shadow$old = true);

(new_link_43075.onload = ((function (seq__42814_43067,chunk__42818_43068,count__42819_43069,i__42820_43070,seq__42646,chunk__42648,count__42649,i__42650,new_link_43075,path_match_43073,node_43072,path,map__42645,map__42645__$1,msg,updates,reload_info){
return (function (e){
var seq__42851_43077 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__42853_43078 = null;
var count__42854_43079 = (0);
var i__42855_43080 = (0);
while(true){
if((i__42855_43080 < count__42854_43079)){
var map__42859_43081 = chunk__42853_43078.cljs$core$IIndexed$_nth$arity$2(null, i__42855_43080);
var map__42859_43082__$1 = cljs.core.__destructure_map(map__42859_43081);
var task_43083 = map__42859_43082__$1;
var fn_str_43084 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42859_43082__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43085 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42859_43082__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43086 = goog.getObjectByName(fn_str_43084,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43085)].join(''));

(fn_obj_43086.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43086.cljs$core$IFn$_invoke$arity$2(path,new_link_43075) : fn_obj_43086.call(null, path,new_link_43075));


var G__43090 = seq__42851_43077;
var G__43091 = chunk__42853_43078;
var G__43092 = count__42854_43079;
var G__43093 = (i__42855_43080 + (1));
seq__42851_43077 = G__43090;
chunk__42853_43078 = G__43091;
count__42854_43079 = G__43092;
i__42855_43080 = G__43093;
continue;
} else {
var temp__5823__auto___43095 = cljs.core.seq(seq__42851_43077);
if(temp__5823__auto___43095){
var seq__42851_43096__$1 = temp__5823__auto___43095;
if(cljs.core.chunked_seq_QMARK_(seq__42851_43096__$1)){
var c__5525__auto___43097 = cljs.core.chunk_first(seq__42851_43096__$1);
var G__43098 = cljs.core.chunk_rest(seq__42851_43096__$1);
var G__43099 = c__5525__auto___43097;
var G__43100 = cljs.core.count(c__5525__auto___43097);
var G__43101 = (0);
seq__42851_43077 = G__43098;
chunk__42853_43078 = G__43099;
count__42854_43079 = G__43100;
i__42855_43080 = G__43101;
continue;
} else {
var map__42860_43102 = cljs.core.first(seq__42851_43096__$1);
var map__42860_43103__$1 = cljs.core.__destructure_map(map__42860_43102);
var task_43104 = map__42860_43103__$1;
var fn_str_43105 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42860_43103__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43106 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42860_43103__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43107 = goog.getObjectByName(fn_str_43105,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43106)].join(''));

(fn_obj_43107.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43107.cljs$core$IFn$_invoke$arity$2(path,new_link_43075) : fn_obj_43107.call(null, path,new_link_43075));


var G__43108 = cljs.core.next(seq__42851_43096__$1);
var G__43109 = null;
var G__43110 = (0);
var G__43111 = (0);
seq__42851_43077 = G__43108;
chunk__42853_43078 = G__43109;
count__42854_43079 = G__43110;
i__42855_43080 = G__43111;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43072);
});})(seq__42814_43067,chunk__42818_43068,count__42819_43069,i__42820_43070,seq__42646,chunk__42648,count__42649,i__42650,new_link_43075,path_match_43073,node_43072,path,map__42645,map__42645__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43073], 0));

goog.dom.insertSiblingAfter(new_link_43075,node_43072);


var G__43114 = seq__42814_43067;
var G__43115 = chunk__42818_43068;
var G__43116 = count__42819_43069;
var G__43118 = (i__42820_43070 + (1));
seq__42814_43067 = G__43114;
chunk__42818_43068 = G__43115;
count__42819_43069 = G__43116;
i__42820_43070 = G__43118;
continue;
} else {
var G__43119 = seq__42814_43067;
var G__43120 = chunk__42818_43068;
var G__43121 = count__42819_43069;
var G__43122 = (i__42820_43070 + (1));
seq__42814_43067 = G__43119;
chunk__42818_43068 = G__43120;
count__42819_43069 = G__43121;
i__42820_43070 = G__43122;
continue;
}
} else {
var G__43123 = seq__42814_43067;
var G__43124 = chunk__42818_43068;
var G__43125 = count__42819_43069;
var G__43126 = (i__42820_43070 + (1));
seq__42814_43067 = G__43123;
chunk__42818_43068 = G__43124;
count__42819_43069 = G__43125;
i__42820_43070 = G__43126;
continue;
}
} else {
var temp__5823__auto___43127 = cljs.core.seq(seq__42814_43067);
if(temp__5823__auto___43127){
var seq__42814_43128__$1 = temp__5823__auto___43127;
if(cljs.core.chunked_seq_QMARK_(seq__42814_43128__$1)){
var c__5525__auto___43129 = cljs.core.chunk_first(seq__42814_43128__$1);
var G__43130 = cljs.core.chunk_rest(seq__42814_43128__$1);
var G__43131 = c__5525__auto___43129;
var G__43132 = cljs.core.count(c__5525__auto___43129);
var G__43133 = (0);
seq__42814_43067 = G__43130;
chunk__42818_43068 = G__43131;
count__42819_43069 = G__43132;
i__42820_43070 = G__43133;
continue;
} else {
var node_43135 = cljs.core.first(seq__42814_43128__$1);
if(cljs.core.not(node_43135.shadow$old)){
var path_match_43136 = shadow.cljs.devtools.client.browser.match_paths(node_43135.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43136)){
var new_link_43137 = (function (){var G__42861 = node_43135.cloneNode(true);
G__42861.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43136),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__42861;
})();
(node_43135.shadow$old = true);

(new_link_43137.onload = ((function (seq__42814_43067,chunk__42818_43068,count__42819_43069,i__42820_43070,seq__42646,chunk__42648,count__42649,i__42650,new_link_43137,path_match_43136,node_43135,seq__42814_43128__$1,temp__5823__auto___43127,path,map__42645,map__42645__$1,msg,updates,reload_info){
return (function (e){
var seq__42862_43138 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__42864_43139 = null;
var count__42865_43140 = (0);
var i__42866_43141 = (0);
while(true){
if((i__42866_43141 < count__42865_43140)){
var map__42872_43142 = chunk__42864_43139.cljs$core$IIndexed$_nth$arity$2(null, i__42866_43141);
var map__42872_43143__$1 = cljs.core.__destructure_map(map__42872_43142);
var task_43144 = map__42872_43143__$1;
var fn_str_43145 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42872_43143__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43146 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42872_43143__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43147 = goog.getObjectByName(fn_str_43145,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43146)].join(''));

(fn_obj_43147.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43147.cljs$core$IFn$_invoke$arity$2(path,new_link_43137) : fn_obj_43147.call(null, path,new_link_43137));


var G__43148 = seq__42862_43138;
var G__43149 = chunk__42864_43139;
var G__43150 = count__42865_43140;
var G__43151 = (i__42866_43141 + (1));
seq__42862_43138 = G__43148;
chunk__42864_43139 = G__43149;
count__42865_43140 = G__43150;
i__42866_43141 = G__43151;
continue;
} else {
var temp__5823__auto___43152__$1 = cljs.core.seq(seq__42862_43138);
if(temp__5823__auto___43152__$1){
var seq__42862_43153__$1 = temp__5823__auto___43152__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42862_43153__$1)){
var c__5525__auto___43154 = cljs.core.chunk_first(seq__42862_43153__$1);
var G__43155 = cljs.core.chunk_rest(seq__42862_43153__$1);
var G__43156 = c__5525__auto___43154;
var G__43157 = cljs.core.count(c__5525__auto___43154);
var G__43158 = (0);
seq__42862_43138 = G__43155;
chunk__42864_43139 = G__43156;
count__42865_43140 = G__43157;
i__42866_43141 = G__43158;
continue;
} else {
var map__42873_43160 = cljs.core.first(seq__42862_43153__$1);
var map__42873_43161__$1 = cljs.core.__destructure_map(map__42873_43160);
var task_43162 = map__42873_43161__$1;
var fn_str_43163 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42873_43161__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43164 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42873_43161__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43167 = goog.getObjectByName(fn_str_43163,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43164)].join(''));

(fn_obj_43167.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43167.cljs$core$IFn$_invoke$arity$2(path,new_link_43137) : fn_obj_43167.call(null, path,new_link_43137));


var G__43168 = cljs.core.next(seq__42862_43153__$1);
var G__43169 = null;
var G__43170 = (0);
var G__43171 = (0);
seq__42862_43138 = G__43168;
chunk__42864_43139 = G__43169;
count__42865_43140 = G__43170;
i__42866_43141 = G__43171;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43135);
});})(seq__42814_43067,chunk__42818_43068,count__42819_43069,i__42820_43070,seq__42646,chunk__42648,count__42649,i__42650,new_link_43137,path_match_43136,node_43135,seq__42814_43128__$1,temp__5823__auto___43127,path,map__42645,map__42645__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43136], 0));

goog.dom.insertSiblingAfter(new_link_43137,node_43135);


var G__43172 = cljs.core.next(seq__42814_43128__$1);
var G__43173 = null;
var G__43174 = (0);
var G__43175 = (0);
seq__42814_43067 = G__43172;
chunk__42818_43068 = G__43173;
count__42819_43069 = G__43174;
i__42820_43070 = G__43175;
continue;
} else {
var G__43176 = cljs.core.next(seq__42814_43128__$1);
var G__43177 = null;
var G__43178 = (0);
var G__43179 = (0);
seq__42814_43067 = G__43176;
chunk__42818_43068 = G__43177;
count__42819_43069 = G__43178;
i__42820_43070 = G__43179;
continue;
}
} else {
var G__43180 = cljs.core.next(seq__42814_43128__$1);
var G__43181 = null;
var G__43182 = (0);
var G__43183 = (0);
seq__42814_43067 = G__43180;
chunk__42818_43068 = G__43181;
count__42819_43069 = G__43182;
i__42820_43070 = G__43183;
continue;
}
}
} else {
}
}
break;
}


var G__43184 = seq__42646;
var G__43185 = chunk__42648;
var G__43186 = count__42649;
var G__43187 = (i__42650 + (1));
seq__42646 = G__43184;
chunk__42648 = G__43185;
count__42649 = G__43186;
i__42650 = G__43187;
continue;
} else {
var G__43188 = seq__42646;
var G__43189 = chunk__42648;
var G__43190 = count__42649;
var G__43191 = (i__42650 + (1));
seq__42646 = G__43188;
chunk__42648 = G__43189;
count__42649 = G__43190;
i__42650 = G__43191;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__42646);
if(temp__5823__auto__){
var seq__42646__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42646__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__42646__$1);
var G__43193 = cljs.core.chunk_rest(seq__42646__$1);
var G__43194 = c__5525__auto__;
var G__43195 = cljs.core.count(c__5525__auto__);
var G__43196 = (0);
seq__42646 = G__43193;
chunk__42648 = G__43194;
count__42649 = G__43195;
i__42650 = G__43196;
continue;
} else {
var path = cljs.core.first(seq__42646__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__42874_43197 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__42878_43198 = null;
var count__42879_43199 = (0);
var i__42880_43200 = (0);
while(true){
if((i__42880_43200 < count__42879_43199)){
var node_43201 = chunk__42878_43198.cljs$core$IIndexed$_nth$arity$2(null, i__42880_43200);
if(cljs.core.not(node_43201.shadow$old)){
var path_match_43202 = shadow.cljs.devtools.client.browser.match_paths(node_43201.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43202)){
var new_link_43203 = (function (){var G__42912 = node_43201.cloneNode(true);
G__42912.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43202),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__42912;
})();
(node_43201.shadow$old = true);

(new_link_43203.onload = ((function (seq__42874_43197,chunk__42878_43198,count__42879_43199,i__42880_43200,seq__42646,chunk__42648,count__42649,i__42650,new_link_43203,path_match_43202,node_43201,path,seq__42646__$1,temp__5823__auto__,map__42645,map__42645__$1,msg,updates,reload_info){
return (function (e){
var seq__42913_43204 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__42915_43205 = null;
var count__42916_43206 = (0);
var i__42917_43207 = (0);
while(true){
if((i__42917_43207 < count__42916_43206)){
var map__42928_43208 = chunk__42915_43205.cljs$core$IIndexed$_nth$arity$2(null, i__42917_43207);
var map__42928_43209__$1 = cljs.core.__destructure_map(map__42928_43208);
var task_43210 = map__42928_43209__$1;
var fn_str_43211 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42928_43209__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43212 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42928_43209__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43213 = goog.getObjectByName(fn_str_43211,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43212)].join(''));

(fn_obj_43213.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43213.cljs$core$IFn$_invoke$arity$2(path,new_link_43203) : fn_obj_43213.call(null, path,new_link_43203));


var G__43214 = seq__42913_43204;
var G__43215 = chunk__42915_43205;
var G__43216 = count__42916_43206;
var G__43217 = (i__42917_43207 + (1));
seq__42913_43204 = G__43214;
chunk__42915_43205 = G__43215;
count__42916_43206 = G__43216;
i__42917_43207 = G__43217;
continue;
} else {
var temp__5823__auto___43218__$1 = cljs.core.seq(seq__42913_43204);
if(temp__5823__auto___43218__$1){
var seq__42913_43219__$1 = temp__5823__auto___43218__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42913_43219__$1)){
var c__5525__auto___43221 = cljs.core.chunk_first(seq__42913_43219__$1);
var G__43222 = cljs.core.chunk_rest(seq__42913_43219__$1);
var G__43223 = c__5525__auto___43221;
var G__43224 = cljs.core.count(c__5525__auto___43221);
var G__43225 = (0);
seq__42913_43204 = G__43222;
chunk__42915_43205 = G__43223;
count__42916_43206 = G__43224;
i__42917_43207 = G__43225;
continue;
} else {
var map__42929_43229 = cljs.core.first(seq__42913_43219__$1);
var map__42929_43230__$1 = cljs.core.__destructure_map(map__42929_43229);
var task_43231 = map__42929_43230__$1;
var fn_str_43232 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42929_43230__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43233 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42929_43230__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43235 = goog.getObjectByName(fn_str_43232,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43233)].join(''));

(fn_obj_43235.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43235.cljs$core$IFn$_invoke$arity$2(path,new_link_43203) : fn_obj_43235.call(null, path,new_link_43203));


var G__43236 = cljs.core.next(seq__42913_43219__$1);
var G__43237 = null;
var G__43238 = (0);
var G__43239 = (0);
seq__42913_43204 = G__43236;
chunk__42915_43205 = G__43237;
count__42916_43206 = G__43238;
i__42917_43207 = G__43239;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43201);
});})(seq__42874_43197,chunk__42878_43198,count__42879_43199,i__42880_43200,seq__42646,chunk__42648,count__42649,i__42650,new_link_43203,path_match_43202,node_43201,path,seq__42646__$1,temp__5823__auto__,map__42645,map__42645__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43202], 0));

goog.dom.insertSiblingAfter(new_link_43203,node_43201);


var G__43240 = seq__42874_43197;
var G__43241 = chunk__42878_43198;
var G__43242 = count__42879_43199;
var G__43243 = (i__42880_43200 + (1));
seq__42874_43197 = G__43240;
chunk__42878_43198 = G__43241;
count__42879_43199 = G__43242;
i__42880_43200 = G__43243;
continue;
} else {
var G__43244 = seq__42874_43197;
var G__43245 = chunk__42878_43198;
var G__43246 = count__42879_43199;
var G__43247 = (i__42880_43200 + (1));
seq__42874_43197 = G__43244;
chunk__42878_43198 = G__43245;
count__42879_43199 = G__43246;
i__42880_43200 = G__43247;
continue;
}
} else {
var G__43248 = seq__42874_43197;
var G__43249 = chunk__42878_43198;
var G__43250 = count__42879_43199;
var G__43251 = (i__42880_43200 + (1));
seq__42874_43197 = G__43248;
chunk__42878_43198 = G__43249;
count__42879_43199 = G__43250;
i__42880_43200 = G__43251;
continue;
}
} else {
var temp__5823__auto___43253__$1 = cljs.core.seq(seq__42874_43197);
if(temp__5823__auto___43253__$1){
var seq__42874_43254__$1 = temp__5823__auto___43253__$1;
if(cljs.core.chunked_seq_QMARK_(seq__42874_43254__$1)){
var c__5525__auto___43255 = cljs.core.chunk_first(seq__42874_43254__$1);
var G__43256 = cljs.core.chunk_rest(seq__42874_43254__$1);
var G__43257 = c__5525__auto___43255;
var G__43258 = cljs.core.count(c__5525__auto___43255);
var G__43259 = (0);
seq__42874_43197 = G__43256;
chunk__42878_43198 = G__43257;
count__42879_43199 = G__43258;
i__42880_43200 = G__43259;
continue;
} else {
var node_43260 = cljs.core.first(seq__42874_43254__$1);
if(cljs.core.not(node_43260.shadow$old)){
var path_match_43261 = shadow.cljs.devtools.client.browser.match_paths(node_43260.getAttribute("href"),path);
if(cljs.core.truth_(path_match_43261)){
var new_link_43262 = (function (){var G__42932 = node_43260.cloneNode(true);
G__42932.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_43261),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__42932;
})();
(node_43260.shadow$old = true);

(new_link_43262.onload = ((function (seq__42874_43197,chunk__42878_43198,count__42879_43199,i__42880_43200,seq__42646,chunk__42648,count__42649,i__42650,new_link_43262,path_match_43261,node_43260,seq__42874_43254__$1,temp__5823__auto___43253__$1,path,seq__42646__$1,temp__5823__auto__,map__42645,map__42645__$1,msg,updates,reload_info){
return (function (e){
var seq__42933_43263 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__42935_43264 = null;
var count__42936_43265 = (0);
var i__42937_43266 = (0);
while(true){
if((i__42937_43266 < count__42936_43265)){
var map__42941_43267 = chunk__42935_43264.cljs$core$IIndexed$_nth$arity$2(null, i__42937_43266);
var map__42941_43268__$1 = cljs.core.__destructure_map(map__42941_43267);
var task_43269 = map__42941_43268__$1;
var fn_str_43270 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42941_43268__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43271 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42941_43268__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43272 = goog.getObjectByName(fn_str_43270,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43271)].join(''));

(fn_obj_43272.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43272.cljs$core$IFn$_invoke$arity$2(path,new_link_43262) : fn_obj_43272.call(null, path,new_link_43262));


var G__43274 = seq__42933_43263;
var G__43275 = chunk__42935_43264;
var G__43276 = count__42936_43265;
var G__43277 = (i__42937_43266 + (1));
seq__42933_43263 = G__43274;
chunk__42935_43264 = G__43275;
count__42936_43265 = G__43276;
i__42937_43266 = G__43277;
continue;
} else {
var temp__5823__auto___43278__$2 = cljs.core.seq(seq__42933_43263);
if(temp__5823__auto___43278__$2){
var seq__42933_43279__$1 = temp__5823__auto___43278__$2;
if(cljs.core.chunked_seq_QMARK_(seq__42933_43279__$1)){
var c__5525__auto___43280 = cljs.core.chunk_first(seq__42933_43279__$1);
var G__43281 = cljs.core.chunk_rest(seq__42933_43279__$1);
var G__43282 = c__5525__auto___43280;
var G__43283 = cljs.core.count(c__5525__auto___43280);
var G__43284 = (0);
seq__42933_43263 = G__43281;
chunk__42935_43264 = G__43282;
count__42936_43265 = G__43283;
i__42937_43266 = G__43284;
continue;
} else {
var map__42944_43285 = cljs.core.first(seq__42933_43279__$1);
var map__42944_43286__$1 = cljs.core.__destructure_map(map__42944_43285);
var task_43287 = map__42944_43286__$1;
var fn_str_43288 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42944_43286__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_43289 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42944_43286__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_43291 = goog.getObjectByName(fn_str_43288,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_43289)].join(''));

(fn_obj_43291.cljs$core$IFn$_invoke$arity$2 ? fn_obj_43291.cljs$core$IFn$_invoke$arity$2(path,new_link_43262) : fn_obj_43291.call(null, path,new_link_43262));


var G__43292 = cljs.core.next(seq__42933_43279__$1);
var G__43293 = null;
var G__43294 = (0);
var G__43295 = (0);
seq__42933_43263 = G__43292;
chunk__42935_43264 = G__43293;
count__42936_43265 = G__43294;
i__42937_43266 = G__43295;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_43260);
});})(seq__42874_43197,chunk__42878_43198,count__42879_43199,i__42880_43200,seq__42646,chunk__42648,count__42649,i__42650,new_link_43262,path_match_43261,node_43260,seq__42874_43254__$1,temp__5823__auto___43253__$1,path,seq__42646__$1,temp__5823__auto__,map__42645,map__42645__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_43261], 0));

goog.dom.insertSiblingAfter(new_link_43262,node_43260);


var G__43296 = cljs.core.next(seq__42874_43254__$1);
var G__43297 = null;
var G__43298 = (0);
var G__43299 = (0);
seq__42874_43197 = G__43296;
chunk__42878_43198 = G__43297;
count__42879_43199 = G__43298;
i__42880_43200 = G__43299;
continue;
} else {
var G__43300 = cljs.core.next(seq__42874_43254__$1);
var G__43301 = null;
var G__43302 = (0);
var G__43303 = (0);
seq__42874_43197 = G__43300;
chunk__42878_43198 = G__43301;
count__42879_43199 = G__43302;
i__42880_43200 = G__43303;
continue;
}
} else {
var G__43304 = cljs.core.next(seq__42874_43254__$1);
var G__43305 = null;
var G__43306 = (0);
var G__43307 = (0);
seq__42874_43197 = G__43304;
chunk__42878_43198 = G__43305;
count__42879_43199 = G__43306;
i__42880_43200 = G__43307;
continue;
}
}
} else {
}
}
break;
}


var G__43308 = cljs.core.next(seq__42646__$1);
var G__43309 = null;
var G__43310 = (0);
var G__43311 = (0);
seq__42646 = G__43308;
chunk__42648 = G__43309;
count__42649 = G__43310;
i__42650 = G__43311;
continue;
} else {
var G__43312 = cljs.core.next(seq__42646__$1);
var G__43313 = null;
var G__43314 = (0);
var G__43315 = (0);
seq__42646 = G__43312;
chunk__42648 = G__43313;
count__42649 = G__43314;
i__42650 = G__43315;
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

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$3 = (function (this$,ns,p__42947){
var map__42948 = p__42947;
var map__42948__$1 = cljs.core.__destructure_map(map__42948);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42948__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(js);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__42951,done,error){
var map__42952 = p__42951;
var map__42952__$1 = cljs.core.__destructure_map(map__42952);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42952__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null, ));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__42953,done,error){
var map__42954 = p__42953;
var map__42954__$1 = cljs.core.__destructure_map(map__42954);
var msg = map__42954__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42954__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42954__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42954__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__42955){
var map__42956 = p__42955;
var map__42956__$1 = cljs.core.__destructure_map(map__42956);
var src = map__42956__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42956__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__42957 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__42957) : done.call(null, G__42957));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__42958){
var map__42959 = p__42958;
var map__42959__$1 = cljs.core.__destructure_map(map__42959);
var msg__$1 = map__42959__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42959__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null, sources_to_load));
}catch (e42960){var ex = e42960;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null, ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__42961){
var map__42962 = p__42961;
var map__42962__$1 = cljs.core.__destructure_map(map__42962);
var env = map__42962__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42962__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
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
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__42970){
var map__42971 = p__42970;
var map__42971__$1 = cljs.core.__destructure_map(map__42971);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42971__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42971__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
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
}),(function (p__42973){
var map__42974 = p__42973;
var map__42974__$1 = cljs.core.__destructure_map(map__42974);
var svc = map__42974__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__42974__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
