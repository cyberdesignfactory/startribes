goog.provide('re_frame.fx');
re_frame.fx.kind = new cljs.core.Keyword(null,"fx","fx",-1237829572);
if(cljs.core.truth_((re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1 ? re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1(re_frame.fx.kind) : re_frame.registrar.kinds.call(null, re_frame.fx.kind)))){
} else {
throw (new Error("Assert failed: (re-frame.registrar/kinds kind)"));
}
re_frame.fx.reg_fx = (function re_frame$fx$reg_fx(id,handler){
return re_frame.registrar.register_handler(re_frame.fx.kind,id,handler);
});
/**
 * An interceptor whose `:after` actions the contents of `:effects`. As a result,
 *   this interceptor is Domino 3.
 * 
 *   This interceptor is silently added (by reg-event-db etc) to the front of
 *   interceptor chains for all events.
 * 
 *   For each key in `:effects` (a map), it calls the registered `effects handler`
 *   (see `reg-fx` for registration of effect handlers).
 * 
 *   So, if `:effects` was:
 *    {:dispatch  [:hello 42]
 *     :db        {...}
 *     :undo      "set flag"}
 * 
 *   it will call the registered effect handlers for each of the map's keys:
 *   `:dispatch`, `:undo` and `:db`. When calling each handler, provides the map
 *   value for that key - so in the example above the effect handler for :dispatch
 *   will be given one arg `[:hello 42]`.
 * 
 *   You cannot rely on the ordering in which effects are executed, other than that
 *   `:db` is guaranteed to be executed first.
 */
re_frame.fx.do_fx = re_frame.interceptor.__GT_interceptor.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"do-fx","do-fx",1194163050),new cljs.core.Keyword(null,"after","after",594996914),(function re_frame$fx$do_fx_after(context){
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__33725 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__33726 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__33726);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5823__auto___33838 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5823__auto___33838)){
var new_db_33839 = temp__5823__auto___33838;
var fexpr__33729_33840 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__33729_33840.cljs$core$IFn$_invoke$arity$1 ? fexpr__33729_33840.cljs$core$IFn$_invoke$arity$1(new_db_33839) : fexpr__33729_33840.call(null, new_db_33839));
} else {
}

var seq__33730 = cljs.core.seq(effects_without_db);
var chunk__33731 = null;
var count__33732 = (0);
var i__33733 = (0);
while(true){
if((i__33733 < count__33732)){
var vec__33740 = chunk__33731.cljs$core$IIndexed$_nth$arity$2(null, i__33733);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33740,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33740,(1),null);
var temp__5821__auto___33841 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5821__auto___33841)){
var effect_fn_33842 = temp__5821__auto___33841;
(effect_fn_33842.cljs$core$IFn$_invoke$arity$1 ? effect_fn_33842.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_33842.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__33847 = seq__33730;
var G__33848 = chunk__33731;
var G__33849 = count__33732;
var G__33850 = (i__33733 + (1));
seq__33730 = G__33847;
chunk__33731 = G__33848;
count__33732 = G__33849;
i__33733 = G__33850;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33730);
if(temp__5823__auto__){
var seq__33730__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33730__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33730__$1);
var G__33852 = cljs.core.chunk_rest(seq__33730__$1);
var G__33853 = c__5525__auto__;
var G__33854 = cljs.core.count(c__5525__auto__);
var G__33855 = (0);
seq__33730 = G__33852;
chunk__33731 = G__33853;
count__33732 = G__33854;
i__33733 = G__33855;
continue;
} else {
var vec__33745 = cljs.core.first(seq__33730__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33745,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33745,(1),null);
var temp__5821__auto___33856 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5821__auto___33856)){
var effect_fn_33857 = temp__5821__auto___33856;
(effect_fn_33857.cljs$core$IFn$_invoke$arity$1 ? effect_fn_33857.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_33857.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__33858 = cljs.core.next(seq__33730__$1);
var G__33859 = null;
var G__33860 = (0);
var G__33861 = (0);
seq__33730 = G__33858;
chunk__33731 = G__33859;
count__33732 = G__33860;
i__33733 = G__33861;
continue;
}
} else {
return null;
}
}
break;
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__33372__auto___33864 = re_frame.interop.now();
var duration__33373__auto___33865 = (end__33372__auto___33864 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__33373__auto___33865,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__33372__auto___33864);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__33725);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5823__auto___33867 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5823__auto___33867)){
var new_db_33868 = temp__5823__auto___33867;
var fexpr__33748_33869 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__33748_33869.cljs$core$IFn$_invoke$arity$1 ? fexpr__33748_33869.cljs$core$IFn$_invoke$arity$1(new_db_33868) : fexpr__33748_33869.call(null, new_db_33868));
} else {
}

var seq__33749 = cljs.core.seq(effects_without_db);
var chunk__33750 = null;
var count__33751 = (0);
var i__33752 = (0);
while(true){
if((i__33752 < count__33751)){
var vec__33765 = chunk__33750.cljs$core$IIndexed$_nth$arity$2(null, i__33752);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33765,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33765,(1),null);
var temp__5821__auto___33872 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5821__auto___33872)){
var effect_fn_33873 = temp__5821__auto___33872;
(effect_fn_33873.cljs$core$IFn$_invoke$arity$1 ? effect_fn_33873.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_33873.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__33874 = seq__33749;
var G__33875 = chunk__33750;
var G__33876 = count__33751;
var G__33877 = (i__33752 + (1));
seq__33749 = G__33874;
chunk__33750 = G__33875;
count__33751 = G__33876;
i__33752 = G__33877;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33749);
if(temp__5823__auto__){
var seq__33749__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33749__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33749__$1);
var G__33878 = cljs.core.chunk_rest(seq__33749__$1);
var G__33879 = c__5525__auto__;
var G__33880 = cljs.core.count(c__5525__auto__);
var G__33881 = (0);
seq__33749 = G__33878;
chunk__33750 = G__33879;
count__33751 = G__33880;
i__33752 = G__33881;
continue;
} else {
var vec__33768 = cljs.core.first(seq__33749__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33768,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33768,(1),null);
var temp__5821__auto___33882 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5821__auto___33882)){
var effect_fn_33883 = temp__5821__auto___33882;
(effect_fn_33883.cljs$core$IFn$_invoke$arity$1 ? effect_fn_33883.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_33883.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__33884 = cljs.core.next(seq__33749__$1);
var G__33885 = null;
var G__33886 = (0);
var G__33887 = (0);
seq__33749 = G__33884;
chunk__33750 = G__33885;
count__33751 = G__33886;
i__33752 = G__33887;
continue;
}
} else {
return null;
}
}
break;
}
}
})], 0));
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__33772){
var map__33773 = p__33772;
var map__33773__$1 = cljs.core.__destructure_map(map__33773);
var effect = map__33773__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33773__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33773__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
if(((cljs.core.empty_QMARK_(dispatch)) || ((!(typeof ms === 'number'))))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-later value:",effect], 0));
} else {
return re_frame.interop.set_timeout_BANG_((function (){
return re_frame.router.dispatch(dispatch);
}),ms);
}
});
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),(function (value){
if(cljs.core.map_QMARK_(value)){
return re_frame.fx.dispatch_later(value);
} else {
var seq__33775 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__33776 = null;
var count__33777 = (0);
var i__33778 = (0);
while(true){
if((i__33778 < count__33777)){
var effect = chunk__33776.cljs$core$IIndexed$_nth$arity$2(null, i__33778);
re_frame.fx.dispatch_later(effect);


var G__33892 = seq__33775;
var G__33893 = chunk__33776;
var G__33894 = count__33777;
var G__33895 = (i__33778 + (1));
seq__33775 = G__33892;
chunk__33776 = G__33893;
count__33777 = G__33894;
i__33778 = G__33895;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33775);
if(temp__5823__auto__){
var seq__33775__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33775__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33775__$1);
var G__33896 = cljs.core.chunk_rest(seq__33775__$1);
var G__33897 = c__5525__auto__;
var G__33898 = cljs.core.count(c__5525__auto__);
var G__33899 = (0);
seq__33775 = G__33896;
chunk__33776 = G__33897;
count__33777 = G__33898;
i__33778 = G__33899;
continue;
} else {
var effect = cljs.core.first(seq__33775__$1);
re_frame.fx.dispatch_later(effect);


var G__33902 = cljs.core.next(seq__33775__$1);
var G__33903 = null;
var G__33904 = (0);
var G__33905 = (0);
seq__33775 = G__33902;
chunk__33776 = G__33903;
count__33777 = G__33904;
i__33778 = G__33905;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (seq_of_effects){
if((!(cljs.core.sequential_QMARK_(seq_of_effects)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect expects a seq, but was given ",cljs.core.type(seq_of_effects)], 0));
} else {
var seq__33783 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__33784 = null;
var count__33785 = (0);
var i__33786 = (0);
while(true){
if((i__33786 < count__33785)){
var vec__33796 = chunk__33784.cljs$core$IIndexed$_nth$arity$2(null, i__33786);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33796,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33796,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5821__auto___33906 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5821__auto___33906)){
var effect_fn_33907 = temp__5821__auto___33906;
(effect_fn_33907.cljs$core$IFn$_invoke$arity$1 ? effect_fn_33907.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_33907.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__33908 = seq__33783;
var G__33909 = chunk__33784;
var G__33910 = count__33785;
var G__33911 = (i__33786 + (1));
seq__33783 = G__33908;
chunk__33784 = G__33909;
count__33785 = G__33910;
i__33786 = G__33911;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33783);
if(temp__5823__auto__){
var seq__33783__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33783__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33783__$1);
var G__33912 = cljs.core.chunk_rest(seq__33783__$1);
var G__33913 = c__5525__auto__;
var G__33914 = cljs.core.count(c__5525__auto__);
var G__33915 = (0);
seq__33783 = G__33912;
chunk__33784 = G__33913;
count__33785 = G__33914;
i__33786 = G__33915;
continue;
} else {
var vec__33802 = cljs.core.first(seq__33783__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33802,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33802,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5821__auto___33917 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5821__auto___33917)){
var effect_fn_33919 = temp__5821__auto___33917;
(effect_fn_33919.cljs$core$IFn$_invoke$arity$1 ? effect_fn_33919.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_33919.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__33920 = cljs.core.next(seq__33783__$1);
var G__33921 = null;
var G__33922 = (0);
var G__33923 = (0);
seq__33783 = G__33920;
chunk__33784 = G__33921;
count__33785 = G__33922;
i__33786 = G__33923;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),(function (value){
if((!(cljs.core.vector_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch value. Expected a vector, but got:",value], 0));
} else {
return re_frame.router.dispatch(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),(function (value){
if((!(cljs.core.sequential_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-n value. Expected a collection, but got:",value], 0));
} else {
var seq__33806 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__33807 = null;
var count__33808 = (0);
var i__33809 = (0);
while(true){
if((i__33809 < count__33808)){
var event = chunk__33807.cljs$core$IIndexed$_nth$arity$2(null, i__33809);
re_frame.router.dispatch(event);


var G__33934 = seq__33806;
var G__33935 = chunk__33807;
var G__33936 = count__33808;
var G__33937 = (i__33809 + (1));
seq__33806 = G__33934;
chunk__33807 = G__33935;
count__33808 = G__33936;
i__33809 = G__33937;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33806);
if(temp__5823__auto__){
var seq__33806__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33806__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33806__$1);
var G__33938 = cljs.core.chunk_rest(seq__33806__$1);
var G__33939 = c__5525__auto__;
var G__33940 = cljs.core.count(c__5525__auto__);
var G__33941 = (0);
seq__33806 = G__33938;
chunk__33807 = G__33939;
count__33808 = G__33940;
i__33809 = G__33941;
continue;
} else {
var event = cljs.core.first(seq__33806__$1);
re_frame.router.dispatch(event);


var G__33942 = cljs.core.next(seq__33806__$1);
var G__33943 = null;
var G__33944 = (0);
var G__33945 = (0);
seq__33806 = G__33942;
chunk__33807 = G__33943;
count__33808 = G__33944;
i__33809 = G__33945;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"deregister-event-handler","deregister-event-handler",-1096518994),(function (value){
var clear_event = cljs.core.partial.cljs$core$IFn$_invoke$arity$2(re_frame.registrar.clear_handlers,re_frame.events.kind);
if(cljs.core.sequential_QMARK_(value)){
var seq__33818 = cljs.core.seq(value);
var chunk__33819 = null;
var count__33820 = (0);
var i__33821 = (0);
while(true){
if((i__33821 < count__33820)){
var event = chunk__33819.cljs$core$IIndexed$_nth$arity$2(null, i__33821);
clear_event(event);


var G__33948 = seq__33818;
var G__33949 = chunk__33819;
var G__33950 = count__33820;
var G__33951 = (i__33821 + (1));
seq__33818 = G__33948;
chunk__33819 = G__33949;
count__33820 = G__33950;
i__33821 = G__33951;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33818);
if(temp__5823__auto__){
var seq__33818__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33818__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33818__$1);
var G__33952 = cljs.core.chunk_rest(seq__33818__$1);
var G__33953 = c__5525__auto__;
var G__33954 = cljs.core.count(c__5525__auto__);
var G__33955 = (0);
seq__33818 = G__33952;
chunk__33819 = G__33953;
count__33820 = G__33954;
i__33821 = G__33955;
continue;
} else {
var event = cljs.core.first(seq__33818__$1);
clear_event(event);


var G__33956 = cljs.core.next(seq__33818__$1);
var G__33957 = null;
var G__33958 = (0);
var G__33959 = (0);
seq__33818 = G__33956;
chunk__33819 = G__33957;
count__33820 = G__33958;
i__33821 = G__33959;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return clear_event(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"db","db",993250759),(function (value){
if((!((cljs.core.deref(re_frame.db.app_db) === value)))){
return cljs.core.reset_BANG_(re_frame.db.app_db,value);
} else {
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__33826 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__33827 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("reagent","quiescent","reagent/quiescent",-16138681)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__33827);

try{try{return null;
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__33372__auto___33960 = re_frame.interop.now();
var duration__33373__auto___33961 = (end__33372__auto___33960 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__33373__auto___33961,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__33372__auto___33960);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__33826);
}} else {
return null;
}
}
}));

//# sourceMappingURL=re_frame.fx.js.map
