goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async38108 = (function (f,blockable,meta38109){
this.f = f;
this.blockable = blockable;
this.meta38109 = meta38109;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async38108.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_38110,meta38109__$1){
var self__ = this;
var _38110__$1 = this;
return (new cljs.core.async.t_cljs$core$async38108(self__.f,self__.blockable,meta38109__$1));
}));

(cljs.core.async.t_cljs$core$async38108.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_38110){
var self__ = this;
var _38110__$1 = this;
return self__.meta38109;
}));

(cljs.core.async.t_cljs$core$async38108.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38108.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async38108.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async38108.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async38108.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta38109","meta38109",-940151346,null)], null);
}));

(cljs.core.async.t_cljs$core$async38108.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async38108.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async38108");

(cljs.core.async.t_cljs$core$async38108.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async38108");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async38108.
 */
cljs.core.async.__GT_t_cljs$core$async38108 = (function cljs$core$async$__GT_t_cljs$core$async38108(f,blockable,meta38109){
return (new cljs.core.async.t_cljs$core$async38108(f,blockable,meta38109));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__38107 = arguments.length;
switch (G__38107) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async38108(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__38113 = arguments.length;
switch (G__38113) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__38115 = arguments.length;
switch (G__38115) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__38119 = arguments.length;
switch (G__38119) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_40487 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_40487) : fn1.call(null, val_40487));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_40487) : fn1.call(null, val_40487));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__38124 = arguments.length;
switch (G__38124) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5821__auto__)){
var ret = temp__5821__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5821__auto__)){
var retb = temp__5821__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___40493 = n;
var x_40494 = (0);
while(true){
if((x_40494 < n__5593__auto___40493)){
(a[x_40494] = x_40494);

var G__40495 = (x_40494 + (1));
x_40494 = G__40495;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async38135 = (function (flag,meta38136){
this.flag = flag;
this.meta38136 = meta38136;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async38135.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_38137,meta38136__$1){
var self__ = this;
var _38137__$1 = this;
return (new cljs.core.async.t_cljs$core$async38135(self__.flag,meta38136__$1));
}));

(cljs.core.async.t_cljs$core$async38135.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_38137){
var self__ = this;
var _38137__$1 = this;
return self__.meta38136;
}));

(cljs.core.async.t_cljs$core$async38135.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38135.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async38135.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async38135.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async38135.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta38136","meta38136",-429055930,null)], null);
}));

(cljs.core.async.t_cljs$core$async38135.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async38135.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async38135");

(cljs.core.async.t_cljs$core$async38135.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async38135");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async38135.
 */
cljs.core.async.__GT_t_cljs$core$async38135 = (function cljs$core$async$__GT_t_cljs$core$async38135(flag,meta38136){
return (new cljs.core.async.t_cljs$core$async38135(flag,meta38136));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async38135(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async38147 = (function (flag,cb,meta38148){
this.flag = flag;
this.cb = cb;
this.meta38148 = meta38148;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async38147.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_38149,meta38148__$1){
var self__ = this;
var _38149__$1 = this;
return (new cljs.core.async.t_cljs$core$async38147(self__.flag,self__.cb,meta38148__$1));
}));

(cljs.core.async.t_cljs$core$async38147.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_38149){
var self__ = this;
var _38149__$1 = this;
return self__.meta38148;
}));

(cljs.core.async.t_cljs$core$async38147.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38147.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async38147.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async38147.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async38147.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta38148","meta38148",-537799888,null)], null);
}));

(cljs.core.async.t_cljs$core$async38147.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async38147.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async38147");

(cljs.core.async.t_cljs$core$async38147.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async38147");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async38147.
 */
cljs.core.async.__GT_t_cljs$core$async38147 = (function cljs$core$async$__GT_t_cljs$core$async38147(flag,cb,meta38148){
return (new cljs.core.async.t_cljs$core$async38147(flag,cb,meta38148));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async38147(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null, (0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null, (1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__38160_SHARP_){
var G__38172 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__38160_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__38172) : fret.call(null, G__38172));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__38161_SHARP_){
var G__38173 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__38161_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__38173) : fret.call(null, G__38173));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__40509 = (i + (1));
i = G__40509;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5823__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null, );
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null, );
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var got = temp__5823__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___40512 = arguments.length;
var i__5727__auto___40513 = (0);
while(true){
if((i__5727__auto___40513 < len__5726__auto___40512)){
args__5732__auto__.push((arguments[i__5727__auto___40513]));

var G__40514 = (i__5727__auto___40513 + (1));
i__5727__auto___40513 = G__40514;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__38180){
var map__38181 = p__38180;
var map__38181__$1 = cljs.core.__destructure_map(map__38181);
var opts = map__38181__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq38174){
var G__38175 = cljs.core.first(seq38174);
var seq38174__$1 = cljs.core.next(seq38174);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__38175,seq38174__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__38192 = arguments.length;
switch (G__38192) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__38027__auto___40516 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38229){
var state_val_38230 = (state_38229[(1)]);
if((state_val_38230 === (7))){
var inst_38225 = (state_38229[(2)]);
var state_38229__$1 = state_38229;
var statearr_38235_40517 = state_38229__$1;
(statearr_38235_40517[(2)] = inst_38225);

(statearr_38235_40517[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (1))){
var state_38229__$1 = state_38229;
var statearr_38243_40518 = state_38229__$1;
(statearr_38243_40518[(2)] = null);

(statearr_38243_40518[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (4))){
var inst_38201 = (state_38229[(7)]);
var inst_38201__$1 = (state_38229[(2)]);
var inst_38204 = (inst_38201__$1 == null);
var state_38229__$1 = (function (){var statearr_38250 = state_38229;
(statearr_38250[(7)] = inst_38201__$1);

return statearr_38250;
})();
if(cljs.core.truth_(inst_38204)){
var statearr_38251_40520 = state_38229__$1;
(statearr_38251_40520[(1)] = (5));

} else {
var statearr_38252_40521 = state_38229__$1;
(statearr_38252_40521[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (13))){
var state_38229__$1 = state_38229;
var statearr_38260_40522 = state_38229__$1;
(statearr_38260_40522[(2)] = null);

(statearr_38260_40522[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (6))){
var inst_38201 = (state_38229[(7)]);
var state_38229__$1 = state_38229;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38229__$1,(11),to,inst_38201);
} else {
if((state_val_38230 === (3))){
var inst_38227 = (state_38229[(2)]);
var state_38229__$1 = state_38229;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38229__$1,inst_38227);
} else {
if((state_val_38230 === (12))){
var state_38229__$1 = state_38229;
var statearr_38271_40523 = state_38229__$1;
(statearr_38271_40523[(2)] = null);

(statearr_38271_40523[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (2))){
var state_38229__$1 = state_38229;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38229__$1,(4),from);
} else {
if((state_val_38230 === (11))){
var inst_38218 = (state_38229[(2)]);
var state_38229__$1 = state_38229;
if(cljs.core.truth_(inst_38218)){
var statearr_38273_40525 = state_38229__$1;
(statearr_38273_40525[(1)] = (12));

} else {
var statearr_38275_40526 = state_38229__$1;
(statearr_38275_40526[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (9))){
var state_38229__$1 = state_38229;
var statearr_38276_40527 = state_38229__$1;
(statearr_38276_40527[(2)] = null);

(statearr_38276_40527[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (5))){
var state_38229__$1 = state_38229;
if(cljs.core.truth_(close_QMARK_)){
var statearr_38277_40528 = state_38229__$1;
(statearr_38277_40528[(1)] = (8));

} else {
var statearr_38278_40529 = state_38229__$1;
(statearr_38278_40529[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (14))){
var inst_38223 = (state_38229[(2)]);
var state_38229__$1 = state_38229;
var statearr_38279_40530 = state_38229__$1;
(statearr_38279_40530[(2)] = inst_38223);

(statearr_38279_40530[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (10))){
var inst_38214 = (state_38229[(2)]);
var state_38229__$1 = state_38229;
var statearr_38281_40532 = state_38229__$1;
(statearr_38281_40532[(2)] = inst_38214);

(statearr_38281_40532[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38230 === (8))){
var inst_38207 = cljs.core.async.close_BANG_(to);
var state_38229__$1 = state_38229;
var statearr_38284_40533 = state_38229__$1;
(statearr_38284_40533[(2)] = inst_38207);

(statearr_38284_40533[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_38286 = [null,null,null,null,null,null,null,null];
(statearr_38286[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_38286[(1)] = (1));

return statearr_38286;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_38229){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38229);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38287){var ex__37784__auto__ = e38287;
var statearr_38291_40534 = state_38229;
(statearr_38291_40534[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38229[(4)]))){
var statearr_38292_40535 = state_38229;
(statearr_38292_40535[(1)] = cljs.core.first((state_38229[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40536 = state_38229;
state_38229 = G__40536;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_38229){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_38229);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38293 = f__38028__auto__();
(statearr_38293[(6)] = c__38027__auto___40516);

return statearr_38293;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__38298){
var vec__38299 = p__38298;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38299,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38299,(1),null);
var job = vec__38299;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__38027__auto___40538 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38306){
var state_val_38307 = (state_38306[(1)]);
if((state_val_38307 === (1))){
var state_38306__$1 = state_38306;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38306__$1,(2),res,v);
} else {
if((state_val_38307 === (2))){
var inst_38303 = (state_38306[(2)]);
var inst_38304 = cljs.core.async.close_BANG_(res);
var state_38306__$1 = (function (){var statearr_38310 = state_38306;
(statearr_38310[(7)] = inst_38303);

return statearr_38310;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_38306__$1,inst_38304);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0 = (function (){
var statearr_38311 = [null,null,null,null,null,null,null,null];
(statearr_38311[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__);

(statearr_38311[(1)] = (1));

return statearr_38311;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1 = (function (state_38306){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38306);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38314){var ex__37784__auto__ = e38314;
var statearr_38315_40540 = state_38306;
(statearr_38315_40540[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38306[(4)]))){
var statearr_38317_40541 = state_38306;
(statearr_38317_40541[(1)] = cljs.core.first((state_38306[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40543 = state_38306;
state_38306 = G__40543;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = function(state_38306){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1.call(this,state_38306);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38318 = f__38028__auto__();
(statearr_38318[(6)] = c__38027__auto___40538);

return statearr_38318;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__38335){
var vec__38340 = p__38335;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38340,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38340,(1),null);
var job = vec__38340;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null, v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___40548 = n;
var __40549 = (0);
while(true){
if((__40549 < n__5593__auto___40548)){
var G__38344_40550 = type;
var G__38344_40551__$1 = (((G__38344_40550 instanceof cljs.core.Keyword))?G__38344_40550.fqn:null);
switch (G__38344_40551__$1) {
case "compute":
var c__38027__auto___40554 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__40549,c__38027__auto___40554,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async){
return (function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = ((function (__40549,c__38027__auto___40554,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async){
return (function (state_38357){
var state_val_38358 = (state_38357[(1)]);
if((state_val_38358 === (1))){
var state_38357__$1 = state_38357;
var statearr_38359_40555 = state_38357__$1;
(statearr_38359_40555[(2)] = null);

(statearr_38359_40555[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38358 === (2))){
var state_38357__$1 = state_38357;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38357__$1,(4),jobs);
} else {
if((state_val_38358 === (3))){
var inst_38355 = (state_38357[(2)]);
var state_38357__$1 = state_38357;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38357__$1,inst_38355);
} else {
if((state_val_38358 === (4))){
var inst_38347 = (state_38357[(2)]);
var inst_38348 = process__$1(inst_38347);
var state_38357__$1 = state_38357;
if(cljs.core.truth_(inst_38348)){
var statearr_38360_40559 = state_38357__$1;
(statearr_38360_40559[(1)] = (5));

} else {
var statearr_38361_40560 = state_38357__$1;
(statearr_38361_40560[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38358 === (5))){
var state_38357__$1 = state_38357;
var statearr_38363_40561 = state_38357__$1;
(statearr_38363_40561[(2)] = null);

(statearr_38363_40561[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38358 === (6))){
var state_38357__$1 = state_38357;
var statearr_38364_40562 = state_38357__$1;
(statearr_38364_40562[(2)] = null);

(statearr_38364_40562[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38358 === (7))){
var inst_38353 = (state_38357[(2)]);
var state_38357__$1 = state_38357;
var statearr_38365_40564 = state_38357__$1;
(statearr_38365_40564[(2)] = inst_38353);

(statearr_38365_40564[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__40549,c__38027__auto___40554,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async))
;
return ((function (__40549,switch__37780__auto__,c__38027__auto___40554,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0 = (function (){
var statearr_38369 = [null,null,null,null,null,null,null];
(statearr_38369[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__);

(statearr_38369[(1)] = (1));

return statearr_38369;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1 = (function (state_38357){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38357);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38370){var ex__37784__auto__ = e38370;
var statearr_38371_40569 = state_38357;
(statearr_38371_40569[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38357[(4)]))){
var statearr_38372_40570 = state_38357;
(statearr_38372_40570[(1)] = cljs.core.first((state_38357[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40571 = state_38357;
state_38357 = G__40571;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = function(state_38357){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1.call(this,state_38357);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__;
})()
;})(__40549,switch__37780__auto__,c__38027__auto___40554,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async))
})();
var state__38029__auto__ = (function (){var statearr_38374 = f__38028__auto__();
(statearr_38374[(6)] = c__38027__auto___40554);

return statearr_38374;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
});})(__40549,c__38027__auto___40554,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async))
);


break;
case "async":
var c__38027__auto___40572 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__40549,c__38027__auto___40572,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async){
return (function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = ((function (__40549,c__38027__auto___40572,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async){
return (function (state_38387){
var state_val_38388 = (state_38387[(1)]);
if((state_val_38388 === (1))){
var state_38387__$1 = state_38387;
var statearr_38389_40573 = state_38387__$1;
(statearr_38389_40573[(2)] = null);

(statearr_38389_40573[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38388 === (2))){
var state_38387__$1 = state_38387;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38387__$1,(4),jobs);
} else {
if((state_val_38388 === (3))){
var inst_38385 = (state_38387[(2)]);
var state_38387__$1 = state_38387;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38387__$1,inst_38385);
} else {
if((state_val_38388 === (4))){
var inst_38377 = (state_38387[(2)]);
var inst_38378 = async(inst_38377);
var state_38387__$1 = state_38387;
if(cljs.core.truth_(inst_38378)){
var statearr_38418_40574 = state_38387__$1;
(statearr_38418_40574[(1)] = (5));

} else {
var statearr_38423_40575 = state_38387__$1;
(statearr_38423_40575[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38388 === (5))){
var state_38387__$1 = state_38387;
var statearr_38424_40577 = state_38387__$1;
(statearr_38424_40577[(2)] = null);

(statearr_38424_40577[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38388 === (6))){
var state_38387__$1 = state_38387;
var statearr_38429_40578 = state_38387__$1;
(statearr_38429_40578[(2)] = null);

(statearr_38429_40578[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38388 === (7))){
var inst_38383 = (state_38387[(2)]);
var state_38387__$1 = state_38387;
var statearr_38430_40579 = state_38387__$1;
(statearr_38430_40579[(2)] = inst_38383);

(statearr_38430_40579[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__40549,c__38027__auto___40572,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async))
;
return ((function (__40549,switch__37780__auto__,c__38027__auto___40572,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0 = (function (){
var statearr_38439 = [null,null,null,null,null,null,null];
(statearr_38439[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__);

(statearr_38439[(1)] = (1));

return statearr_38439;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1 = (function (state_38387){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38387);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38440){var ex__37784__auto__ = e38440;
var statearr_38441_40580 = state_38387;
(statearr_38441_40580[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38387[(4)]))){
var statearr_38443_40581 = state_38387;
(statearr_38443_40581[(1)] = cljs.core.first((state_38387[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40582 = state_38387;
state_38387 = G__40582;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = function(state_38387){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1.call(this,state_38387);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__;
})()
;})(__40549,switch__37780__auto__,c__38027__auto___40572,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async))
})();
var state__38029__auto__ = (function (){var statearr_38445 = f__38028__auto__();
(statearr_38445[(6)] = c__38027__auto___40572);

return statearr_38445;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
});})(__40549,c__38027__auto___40572,G__38344_40550,G__38344_40551__$1,n__5593__auto___40548,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38344_40551__$1)].join('')));

}

var G__40583 = (__40549 + (1));
__40549 = G__40583;
continue;
} else {
}
break;
}

var c__38027__auto___40584 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38470){
var state_val_38471 = (state_38470[(1)]);
if((state_val_38471 === (7))){
var inst_38465 = (state_38470[(2)]);
var state_38470__$1 = state_38470;
var statearr_38472_40588 = state_38470__$1;
(statearr_38472_40588[(2)] = inst_38465);

(statearr_38472_40588[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38471 === (1))){
var state_38470__$1 = state_38470;
var statearr_38473_40593 = state_38470__$1;
(statearr_38473_40593[(2)] = null);

(statearr_38473_40593[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38471 === (4))){
var inst_38448 = (state_38470[(7)]);
var inst_38448__$1 = (state_38470[(2)]);
var inst_38449 = (inst_38448__$1 == null);
var state_38470__$1 = (function (){var statearr_38475 = state_38470;
(statearr_38475[(7)] = inst_38448__$1);

return statearr_38475;
})();
if(cljs.core.truth_(inst_38449)){
var statearr_38476_40594 = state_38470__$1;
(statearr_38476_40594[(1)] = (5));

} else {
var statearr_38488_40595 = state_38470__$1;
(statearr_38488_40595[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38471 === (6))){
var inst_38455 = (state_38470[(8)]);
var inst_38448 = (state_38470[(7)]);
var inst_38455__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_38456 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_38457 = [inst_38448,inst_38455__$1];
var inst_38458 = (new cljs.core.PersistentVector(null,2,(5),inst_38456,inst_38457,null));
var state_38470__$1 = (function (){var statearr_38499 = state_38470;
(statearr_38499[(8)] = inst_38455__$1);

return statearr_38499;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38470__$1,(8),jobs,inst_38458);
} else {
if((state_val_38471 === (3))){
var inst_38467 = (state_38470[(2)]);
var state_38470__$1 = state_38470;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38470__$1,inst_38467);
} else {
if((state_val_38471 === (2))){
var state_38470__$1 = state_38470;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38470__$1,(4),from);
} else {
if((state_val_38471 === (9))){
var inst_38462 = (state_38470[(2)]);
var state_38470__$1 = (function (){var statearr_38511 = state_38470;
(statearr_38511[(9)] = inst_38462);

return statearr_38511;
})();
var statearr_38517_40604 = state_38470__$1;
(statearr_38517_40604[(2)] = null);

(statearr_38517_40604[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38471 === (5))){
var inst_38451 = cljs.core.async.close_BANG_(jobs);
var state_38470__$1 = state_38470;
var statearr_38523_40605 = state_38470__$1;
(statearr_38523_40605[(2)] = inst_38451);

(statearr_38523_40605[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38471 === (8))){
var inst_38455 = (state_38470[(8)]);
var inst_38460 = (state_38470[(2)]);
var state_38470__$1 = (function (){var statearr_38524 = state_38470;
(statearr_38524[(10)] = inst_38460);

return statearr_38524;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38470__$1,(9),results,inst_38455);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0 = (function (){
var statearr_38530 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_38530[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__);

(statearr_38530[(1)] = (1));

return statearr_38530;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1 = (function (state_38470){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38470);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38538){var ex__37784__auto__ = e38538;
var statearr_38544_40606 = state_38470;
(statearr_38544_40606[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38470[(4)]))){
var statearr_38550_40607 = state_38470;
(statearr_38550_40607[(1)] = cljs.core.first((state_38470[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40608 = state_38470;
state_38470 = G__40608;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = function(state_38470){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1.call(this,state_38470);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38551 = f__38028__auto__();
(statearr_38551[(6)] = c__38027__auto___40584);

return statearr_38551;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


var c__38027__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38591){
var state_val_38592 = (state_38591[(1)]);
if((state_val_38592 === (7))){
var inst_38587 = (state_38591[(2)]);
var state_38591__$1 = state_38591;
var statearr_38593_40609 = state_38591__$1;
(statearr_38593_40609[(2)] = inst_38587);

(statearr_38593_40609[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (20))){
var state_38591__$1 = state_38591;
var statearr_38594_40610 = state_38591__$1;
(statearr_38594_40610[(2)] = null);

(statearr_38594_40610[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (1))){
var state_38591__$1 = state_38591;
var statearr_38595_40611 = state_38591__$1;
(statearr_38595_40611[(2)] = null);

(statearr_38595_40611[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (4))){
var inst_38554 = (state_38591[(7)]);
var inst_38554__$1 = (state_38591[(2)]);
var inst_38555 = (inst_38554__$1 == null);
var state_38591__$1 = (function (){var statearr_38596 = state_38591;
(statearr_38596[(7)] = inst_38554__$1);

return statearr_38596;
})();
if(cljs.core.truth_(inst_38555)){
var statearr_38598_40613 = state_38591__$1;
(statearr_38598_40613[(1)] = (5));

} else {
var statearr_38599_40615 = state_38591__$1;
(statearr_38599_40615[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (15))){
var inst_38567 = (state_38591[(8)]);
var state_38591__$1 = state_38591;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38591__$1,(18),to,inst_38567);
} else {
if((state_val_38592 === (21))){
var inst_38582 = (state_38591[(2)]);
var state_38591__$1 = state_38591;
var statearr_38608_40616 = state_38591__$1;
(statearr_38608_40616[(2)] = inst_38582);

(statearr_38608_40616[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (13))){
var inst_38584 = (state_38591[(2)]);
var state_38591__$1 = (function (){var statearr_38613 = state_38591;
(statearr_38613[(9)] = inst_38584);

return statearr_38613;
})();
var statearr_38615_40617 = state_38591__$1;
(statearr_38615_40617[(2)] = null);

(statearr_38615_40617[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (6))){
var inst_38554 = (state_38591[(7)]);
var state_38591__$1 = state_38591;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38591__$1,(11),inst_38554);
} else {
if((state_val_38592 === (17))){
var inst_38576 = (state_38591[(2)]);
var state_38591__$1 = state_38591;
if(cljs.core.truth_(inst_38576)){
var statearr_38616_40622 = state_38591__$1;
(statearr_38616_40622[(1)] = (19));

} else {
var statearr_38617_40623 = state_38591__$1;
(statearr_38617_40623[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (3))){
var inst_38589 = (state_38591[(2)]);
var state_38591__$1 = state_38591;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38591__$1,inst_38589);
} else {
if((state_val_38592 === (12))){
var inst_38564 = (state_38591[(10)]);
var state_38591__$1 = state_38591;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38591__$1,(14),inst_38564);
} else {
if((state_val_38592 === (2))){
var state_38591__$1 = state_38591;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38591__$1,(4),results);
} else {
if((state_val_38592 === (19))){
var state_38591__$1 = state_38591;
var statearr_38618_40624 = state_38591__$1;
(statearr_38618_40624[(2)] = null);

(statearr_38618_40624[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (11))){
var inst_38564 = (state_38591[(2)]);
var state_38591__$1 = (function (){var statearr_38619 = state_38591;
(statearr_38619[(10)] = inst_38564);

return statearr_38619;
})();
var statearr_38620_40625 = state_38591__$1;
(statearr_38620_40625[(2)] = null);

(statearr_38620_40625[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (9))){
var state_38591__$1 = state_38591;
var statearr_38622_40626 = state_38591__$1;
(statearr_38622_40626[(2)] = null);

(statearr_38622_40626[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (5))){
var state_38591__$1 = state_38591;
if(cljs.core.truth_(close_QMARK_)){
var statearr_38624_40627 = state_38591__$1;
(statearr_38624_40627[(1)] = (8));

} else {
var statearr_38626_40628 = state_38591__$1;
(statearr_38626_40628[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (14))){
var inst_38569 = (state_38591[(11)]);
var inst_38567 = (state_38591[(8)]);
var inst_38567__$1 = (state_38591[(2)]);
var inst_38568 = (inst_38567__$1 == null);
var inst_38569__$1 = cljs.core.not(inst_38568);
var state_38591__$1 = (function (){var statearr_38627 = state_38591;
(statearr_38627[(11)] = inst_38569__$1);

(statearr_38627[(8)] = inst_38567__$1);

return statearr_38627;
})();
if(inst_38569__$1){
var statearr_38628_40629 = state_38591__$1;
(statearr_38628_40629[(1)] = (15));

} else {
var statearr_38629_40630 = state_38591__$1;
(statearr_38629_40630[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (16))){
var inst_38569 = (state_38591[(11)]);
var state_38591__$1 = state_38591;
var statearr_38630_40631 = state_38591__$1;
(statearr_38630_40631[(2)] = inst_38569);

(statearr_38630_40631[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (10))){
var inst_38561 = (state_38591[(2)]);
var state_38591__$1 = state_38591;
var statearr_38631_40632 = state_38591__$1;
(statearr_38631_40632[(2)] = inst_38561);

(statearr_38631_40632[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (18))){
var inst_38572 = (state_38591[(2)]);
var state_38591__$1 = state_38591;
var statearr_38632_40633 = state_38591__$1;
(statearr_38632_40633[(2)] = inst_38572);

(statearr_38632_40633[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38592 === (8))){
var inst_38558 = cljs.core.async.close_BANG_(to);
var state_38591__$1 = state_38591;
var statearr_38634_40634 = state_38591__$1;
(statearr_38634_40634[(2)] = inst_38558);

(statearr_38634_40634[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0 = (function (){
var statearr_38635 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38635[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__);

(statearr_38635[(1)] = (1));

return statearr_38635;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1 = (function (state_38591){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38591);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38637){var ex__37784__auto__ = e38637;
var statearr_38638_40635 = state_38591;
(statearr_38638_40635[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38591[(4)]))){
var statearr_38639_40636 = state_38591;
(statearr_38639_40636[(1)] = cljs.core.first((state_38591[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40637 = state_38591;
state_38591 = G__40637;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__ = function(state_38591){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1.call(this,state_38591);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37781__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38640 = f__38028__auto__();
(statearr_38640[(6)] = c__38027__auto__);

return statearr_38640;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));

return c__38027__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__38642 = arguments.length;
switch (G__38642) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__38645 = arguments.length;
switch (G__38645) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__38648 = arguments.length;
switch (G__38648) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__38027__auto___40648 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38674){
var state_val_38676 = (state_38674[(1)]);
if((state_val_38676 === (7))){
var inst_38670 = (state_38674[(2)]);
var state_38674__$1 = state_38674;
var statearr_38677_40649 = state_38674__$1;
(statearr_38677_40649[(2)] = inst_38670);

(statearr_38677_40649[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (1))){
var state_38674__$1 = state_38674;
var statearr_38678_40650 = state_38674__$1;
(statearr_38678_40650[(2)] = null);

(statearr_38678_40650[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (4))){
var inst_38651 = (state_38674[(7)]);
var inst_38651__$1 = (state_38674[(2)]);
var inst_38652 = (inst_38651__$1 == null);
var state_38674__$1 = (function (){var statearr_38680 = state_38674;
(statearr_38680[(7)] = inst_38651__$1);

return statearr_38680;
})();
if(cljs.core.truth_(inst_38652)){
var statearr_38681_40654 = state_38674__$1;
(statearr_38681_40654[(1)] = (5));

} else {
var statearr_38682_40655 = state_38674__$1;
(statearr_38682_40655[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (13))){
var state_38674__$1 = state_38674;
var statearr_38683_40659 = state_38674__$1;
(statearr_38683_40659[(2)] = null);

(statearr_38683_40659[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (6))){
var inst_38651 = (state_38674[(7)]);
var inst_38657 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_38651) : p.call(null, inst_38651));
var state_38674__$1 = state_38674;
if(cljs.core.truth_(inst_38657)){
var statearr_38684_40660 = state_38674__$1;
(statearr_38684_40660[(1)] = (9));

} else {
var statearr_38685_40661 = state_38674__$1;
(statearr_38685_40661[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (3))){
var inst_38672 = (state_38674[(2)]);
var state_38674__$1 = state_38674;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38674__$1,inst_38672);
} else {
if((state_val_38676 === (12))){
var state_38674__$1 = state_38674;
var statearr_38686_40662 = state_38674__$1;
(statearr_38686_40662[(2)] = null);

(statearr_38686_40662[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (2))){
var state_38674__$1 = state_38674;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38674__$1,(4),ch);
} else {
if((state_val_38676 === (11))){
var inst_38651 = (state_38674[(7)]);
var inst_38661 = (state_38674[(2)]);
var state_38674__$1 = state_38674;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38674__$1,(8),inst_38661,inst_38651);
} else {
if((state_val_38676 === (9))){
var state_38674__$1 = state_38674;
var statearr_38688_40663 = state_38674__$1;
(statearr_38688_40663[(2)] = tc);

(statearr_38688_40663[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (5))){
var inst_38654 = cljs.core.async.close_BANG_(tc);
var inst_38655 = cljs.core.async.close_BANG_(fc);
var state_38674__$1 = (function (){var statearr_38689 = state_38674;
(statearr_38689[(8)] = inst_38654);

return statearr_38689;
})();
var statearr_38690_40664 = state_38674__$1;
(statearr_38690_40664[(2)] = inst_38655);

(statearr_38690_40664[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (14))){
var inst_38668 = (state_38674[(2)]);
var state_38674__$1 = state_38674;
var statearr_38691_40665 = state_38674__$1;
(statearr_38691_40665[(2)] = inst_38668);

(statearr_38691_40665[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (10))){
var state_38674__$1 = state_38674;
var statearr_38692_40666 = state_38674__$1;
(statearr_38692_40666[(2)] = fc);

(statearr_38692_40666[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38676 === (8))){
var inst_38663 = (state_38674[(2)]);
var state_38674__$1 = state_38674;
if(cljs.core.truth_(inst_38663)){
var statearr_38693_40670 = state_38674__$1;
(statearr_38693_40670[(1)] = (12));

} else {
var statearr_38694_40671 = state_38674__$1;
(statearr_38694_40671[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_38696 = [null,null,null,null,null,null,null,null,null];
(statearr_38696[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_38696[(1)] = (1));

return statearr_38696;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_38674){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38674);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38697){var ex__37784__auto__ = e38697;
var statearr_38698_40673 = state_38674;
(statearr_38698_40673[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38674[(4)]))){
var statearr_38699_40674 = state_38674;
(statearr_38699_40674[(1)] = cljs.core.first((state_38674[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40675 = state_38674;
state_38674 = G__40675;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_38674){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_38674);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38700 = f__38028__auto__();
(statearr_38700[(6)] = c__38027__auto___40648);

return statearr_38700;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__38027__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38723){
var state_val_38724 = (state_38723[(1)]);
if((state_val_38724 === (7))){
var inst_38719 = (state_38723[(2)]);
var state_38723__$1 = state_38723;
var statearr_38725_40676 = state_38723__$1;
(statearr_38725_40676[(2)] = inst_38719);

(statearr_38725_40676[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38724 === (1))){
var inst_38701 = init;
var inst_38702 = inst_38701;
var state_38723__$1 = (function (){var statearr_38726 = state_38723;
(statearr_38726[(7)] = inst_38702);

return statearr_38726;
})();
var statearr_38727_40677 = state_38723__$1;
(statearr_38727_40677[(2)] = null);

(statearr_38727_40677[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38724 === (4))){
var inst_38705 = (state_38723[(8)]);
var inst_38705__$1 = (state_38723[(2)]);
var inst_38706 = (inst_38705__$1 == null);
var state_38723__$1 = (function (){var statearr_38728 = state_38723;
(statearr_38728[(8)] = inst_38705__$1);

return statearr_38728;
})();
if(cljs.core.truth_(inst_38706)){
var statearr_38729_40678 = state_38723__$1;
(statearr_38729_40678[(1)] = (5));

} else {
var statearr_38730_40679 = state_38723__$1;
(statearr_38730_40679[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38724 === (6))){
var inst_38710 = (state_38723[(9)]);
var inst_38702 = (state_38723[(7)]);
var inst_38705 = (state_38723[(8)]);
var inst_38710__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_38702,inst_38705) : f.call(null, inst_38702,inst_38705));
var inst_38711 = cljs.core.reduced_QMARK_(inst_38710__$1);
var state_38723__$1 = (function (){var statearr_38732 = state_38723;
(statearr_38732[(9)] = inst_38710__$1);

return statearr_38732;
})();
if(inst_38711){
var statearr_38733_40680 = state_38723__$1;
(statearr_38733_40680[(1)] = (8));

} else {
var statearr_38734_40681 = state_38723__$1;
(statearr_38734_40681[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38724 === (3))){
var inst_38721 = (state_38723[(2)]);
var state_38723__$1 = state_38723;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38723__$1,inst_38721);
} else {
if((state_val_38724 === (2))){
var state_38723__$1 = state_38723;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38723__$1,(4),ch);
} else {
if((state_val_38724 === (9))){
var inst_38710 = (state_38723[(9)]);
var inst_38702 = inst_38710;
var state_38723__$1 = (function (){var statearr_38735 = state_38723;
(statearr_38735[(7)] = inst_38702);

return statearr_38735;
})();
var statearr_38736_40685 = state_38723__$1;
(statearr_38736_40685[(2)] = null);

(statearr_38736_40685[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38724 === (5))){
var inst_38702 = (state_38723[(7)]);
var state_38723__$1 = state_38723;
var statearr_38737_40686 = state_38723__$1;
(statearr_38737_40686[(2)] = inst_38702);

(statearr_38737_40686[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38724 === (10))){
var inst_38717 = (state_38723[(2)]);
var state_38723__$1 = state_38723;
var statearr_38739_40687 = state_38723__$1;
(statearr_38739_40687[(2)] = inst_38717);

(statearr_38739_40687[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38724 === (8))){
var inst_38710 = (state_38723[(9)]);
var inst_38713 = cljs.core.deref(inst_38710);
var state_38723__$1 = state_38723;
var statearr_38740_40688 = state_38723__$1;
(statearr_38740_40688[(2)] = inst_38713);

(statearr_38740_40688[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__37781__auto__ = null;
var cljs$core$async$reduce_$_state_machine__37781__auto____0 = (function (){
var statearr_38742 = [null,null,null,null,null,null,null,null,null,null];
(statearr_38742[(0)] = cljs$core$async$reduce_$_state_machine__37781__auto__);

(statearr_38742[(1)] = (1));

return statearr_38742;
});
var cljs$core$async$reduce_$_state_machine__37781__auto____1 = (function (state_38723){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38723);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38743){var ex__37784__auto__ = e38743;
var statearr_38744_40691 = state_38723;
(statearr_38744_40691[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38723[(4)]))){
var statearr_38745_40692 = state_38723;
(statearr_38745_40692[(1)] = cljs.core.first((state_38723[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40695 = state_38723;
state_38723 = G__40695;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__37781__auto__ = function(state_38723){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__37781__auto____1.call(this,state_38723);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__37781__auto____0;
cljs$core$async$reduce_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__37781__auto____1;
return cljs$core$async$reduce_$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38747 = f__38028__auto__();
(statearr_38747[(6)] = c__38027__auto__);

return statearr_38747;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));

return c__38027__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null, f));
var c__38027__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38754){
var state_val_38755 = (state_38754[(1)]);
if((state_val_38755 === (1))){
var inst_38749 = cljs.core.async.reduce(f__$1,init,ch);
var state_38754__$1 = state_38754;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38754__$1,(2),inst_38749);
} else {
if((state_val_38755 === (2))){
var inst_38751 = (state_38754[(2)]);
var inst_38752 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_38751) : f__$1.call(null, inst_38751));
var state_38754__$1 = state_38754;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38754__$1,inst_38752);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__37781__auto__ = null;
var cljs$core$async$transduce_$_state_machine__37781__auto____0 = (function (){
var statearr_38758 = [null,null,null,null,null,null,null];
(statearr_38758[(0)] = cljs$core$async$transduce_$_state_machine__37781__auto__);

(statearr_38758[(1)] = (1));

return statearr_38758;
});
var cljs$core$async$transduce_$_state_machine__37781__auto____1 = (function (state_38754){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38754);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38759){var ex__37784__auto__ = e38759;
var statearr_38760_40696 = state_38754;
(statearr_38760_40696[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38754[(4)]))){
var statearr_38761_40697 = state_38754;
(statearr_38761_40697[(1)] = cljs.core.first((state_38754[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40698 = state_38754;
state_38754 = G__40698;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__37781__auto__ = function(state_38754){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__37781__auto____1.call(this,state_38754);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__37781__auto____0;
cljs$core$async$transduce_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__37781__auto____1;
return cljs$core$async$transduce_$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38763 = f__38028__auto__();
(statearr_38763[(6)] = c__38027__auto__);

return statearr_38763;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));

return c__38027__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__38766 = arguments.length;
switch (G__38766) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__38027__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38793){
var state_val_38794 = (state_38793[(1)]);
if((state_val_38794 === (7))){
var inst_38775 = (state_38793[(2)]);
var state_38793__$1 = state_38793;
var statearr_38796_40707 = state_38793__$1;
(statearr_38796_40707[(2)] = inst_38775);

(statearr_38796_40707[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (1))){
var inst_38768 = cljs.core.seq(coll);
var inst_38769 = inst_38768;
var state_38793__$1 = (function (){var statearr_38797 = state_38793;
(statearr_38797[(7)] = inst_38769);

return statearr_38797;
})();
var statearr_38798_40708 = state_38793__$1;
(statearr_38798_40708[(2)] = null);

(statearr_38798_40708[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (4))){
var inst_38769 = (state_38793[(7)]);
var inst_38773 = cljs.core.first(inst_38769);
var state_38793__$1 = state_38793;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38793__$1,(7),ch,inst_38773);
} else {
if((state_val_38794 === (13))){
var inst_38787 = (state_38793[(2)]);
var state_38793__$1 = state_38793;
var statearr_38800_40709 = state_38793__$1;
(statearr_38800_40709[(2)] = inst_38787);

(statearr_38800_40709[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (6))){
var inst_38778 = (state_38793[(2)]);
var state_38793__$1 = state_38793;
if(cljs.core.truth_(inst_38778)){
var statearr_38802_40710 = state_38793__$1;
(statearr_38802_40710[(1)] = (8));

} else {
var statearr_38803_40711 = state_38793__$1;
(statearr_38803_40711[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (3))){
var inst_38791 = (state_38793[(2)]);
var state_38793__$1 = state_38793;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38793__$1,inst_38791);
} else {
if((state_val_38794 === (12))){
var state_38793__$1 = state_38793;
var statearr_38804_40712 = state_38793__$1;
(statearr_38804_40712[(2)] = null);

(statearr_38804_40712[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (2))){
var inst_38769 = (state_38793[(7)]);
var state_38793__$1 = state_38793;
if(cljs.core.truth_(inst_38769)){
var statearr_38806_40716 = state_38793__$1;
(statearr_38806_40716[(1)] = (4));

} else {
var statearr_38807_40717 = state_38793__$1;
(statearr_38807_40717[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (11))){
var inst_38784 = cljs.core.async.close_BANG_(ch);
var state_38793__$1 = state_38793;
var statearr_38808_40721 = state_38793__$1;
(statearr_38808_40721[(2)] = inst_38784);

(statearr_38808_40721[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (9))){
var state_38793__$1 = state_38793;
if(cljs.core.truth_(close_QMARK_)){
var statearr_38810_40722 = state_38793__$1;
(statearr_38810_40722[(1)] = (11));

} else {
var statearr_38811_40723 = state_38793__$1;
(statearr_38811_40723[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (5))){
var inst_38769 = (state_38793[(7)]);
var state_38793__$1 = state_38793;
var statearr_38812_40724 = state_38793__$1;
(statearr_38812_40724[(2)] = inst_38769);

(statearr_38812_40724[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (10))){
var inst_38789 = (state_38793[(2)]);
var state_38793__$1 = state_38793;
var statearr_38814_40725 = state_38793__$1;
(statearr_38814_40725[(2)] = inst_38789);

(statearr_38814_40725[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38794 === (8))){
var inst_38769 = (state_38793[(7)]);
var inst_38780 = cljs.core.next(inst_38769);
var inst_38769__$1 = inst_38780;
var state_38793__$1 = (function (){var statearr_38815 = state_38793;
(statearr_38815[(7)] = inst_38769__$1);

return statearr_38815;
})();
var statearr_38817_40729 = state_38793__$1;
(statearr_38817_40729[(2)] = null);

(statearr_38817_40729[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_38818 = [null,null,null,null,null,null,null,null];
(statearr_38818[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_38818[(1)] = (1));

return statearr_38818;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_38793){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38793);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e38819){var ex__37784__auto__ = e38819;
var statearr_38821_40730 = state_38793;
(statearr_38821_40730[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38793[(4)]))){
var statearr_38822_40731 = state_38793;
(statearr_38822_40731[(1)] = cljs.core.first((state_38793[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40732 = state_38793;
state_38793 = G__40732;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_38793){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_38793);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_38823 = f__38028__auto__();
(statearr_38823[(6)] = c__38027__auto__);

return statearr_38823;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));

return c__38027__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__38826 = arguments.length;
switch (G__38826) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_40737 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null, _));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null, _));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_40737(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_40738 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null, m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null, m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_40738(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_40743 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_40743(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_40744 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_40744(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async38831 = (function (ch,cs,meta38832){
this.ch = ch;
this.cs = cs;
this.meta38832 = meta38832;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_38833,meta38832__$1){
var self__ = this;
var _38833__$1 = this;
return (new cljs.core.async.t_cljs$core$async38831(self__.ch,self__.cs,meta38832__$1));
}));

(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_38833){
var self__ = this;
var _38833__$1 = this;
return self__.meta38832;
}));

(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async38831.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async38831.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta38832","meta38832",155031525,null)], null);
}));

(cljs.core.async.t_cljs$core$async38831.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async38831.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async38831");

(cljs.core.async.t_cljs$core$async38831.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async38831");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async38831.
 */
cljs.core.async.__GT_t_cljs$core$async38831 = (function cljs$core$async$__GT_t_cljs$core$async38831(ch,cs,meta38832){
return (new cljs.core.async.t_cljs$core$async38831(ch,cs,meta38832));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async38831(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__38027__auto___40753 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_38982){
var state_val_38984 = (state_38982[(1)]);
if((state_val_38984 === (7))){
var inst_38977 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_38995_40754 = state_38982__$1;
(statearr_38995_40754[(2)] = inst_38977);

(statearr_38995_40754[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (20))){
var inst_38872 = (state_38982[(7)]);
var inst_38887 = cljs.core.first(inst_38872);
var inst_38888 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_38887,(0),null);
var inst_38889 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_38887,(1),null);
var state_38982__$1 = (function (){var statearr_38996 = state_38982;
(statearr_38996[(8)] = inst_38888);

return statearr_38996;
})();
if(cljs.core.truth_(inst_38889)){
var statearr_38997_40755 = state_38982__$1;
(statearr_38997_40755[(1)] = (22));

} else {
var statearr_38998_40756 = state_38982__$1;
(statearr_38998_40756[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (27))){
var inst_38922 = (state_38982[(9)]);
var inst_38927 = (state_38982[(10)]);
var inst_38838 = (state_38982[(11)]);
var inst_38920 = (state_38982[(12)]);
var inst_38927__$1 = cljs.core._nth(inst_38920,inst_38922);
var inst_38928 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_38927__$1,inst_38838,done);
var state_38982__$1 = (function (){var statearr_39002 = state_38982;
(statearr_39002[(10)] = inst_38927__$1);

return statearr_39002;
})();
if(cljs.core.truth_(inst_38928)){
var statearr_39004_40757 = state_38982__$1;
(statearr_39004_40757[(1)] = (30));

} else {
var statearr_39005_40758 = state_38982__$1;
(statearr_39005_40758[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (1))){
var state_38982__$1 = state_38982;
var statearr_39009_40759 = state_38982__$1;
(statearr_39009_40759[(2)] = null);

(statearr_39009_40759[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (24))){
var inst_38872 = (state_38982[(7)]);
var inst_38897 = (state_38982[(2)]);
var inst_38898 = cljs.core.next(inst_38872);
var inst_38847 = inst_38898;
var inst_38848 = null;
var inst_38849 = (0);
var inst_38850 = (0);
var state_38982__$1 = (function (){var statearr_39012 = state_38982;
(statearr_39012[(13)] = inst_38847);

(statearr_39012[(14)] = inst_38897);

(statearr_39012[(15)] = inst_38850);

(statearr_39012[(16)] = inst_38848);

(statearr_39012[(17)] = inst_38849);

return statearr_39012;
})();
var statearr_39014_40762 = state_38982__$1;
(statearr_39014_40762[(2)] = null);

(statearr_39014_40762[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (39))){
var state_38982__$1 = state_38982;
var statearr_39020_40763 = state_38982__$1;
(statearr_39020_40763[(2)] = null);

(statearr_39020_40763[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (4))){
var inst_38838 = (state_38982[(11)]);
var inst_38838__$1 = (state_38982[(2)]);
var inst_38839 = (inst_38838__$1 == null);
var state_38982__$1 = (function (){var statearr_39026 = state_38982;
(statearr_39026[(11)] = inst_38838__$1);

return statearr_39026;
})();
if(cljs.core.truth_(inst_38839)){
var statearr_39027_40764 = state_38982__$1;
(statearr_39027_40764[(1)] = (5));

} else {
var statearr_39029_40765 = state_38982__$1;
(statearr_39029_40765[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (15))){
var inst_38847 = (state_38982[(13)]);
var inst_38850 = (state_38982[(15)]);
var inst_38848 = (state_38982[(16)]);
var inst_38849 = (state_38982[(17)]);
var inst_38868 = (state_38982[(2)]);
var inst_38869 = (inst_38850 + (1));
var tmp39016 = inst_38847;
var tmp39017 = inst_38848;
var tmp39018 = inst_38849;
var inst_38847__$1 = tmp39016;
var inst_38848__$1 = tmp39017;
var inst_38849__$1 = tmp39018;
var inst_38850__$1 = inst_38869;
var state_38982__$1 = (function (){var statearr_39032 = state_38982;
(statearr_39032[(18)] = inst_38868);

(statearr_39032[(13)] = inst_38847__$1);

(statearr_39032[(15)] = inst_38850__$1);

(statearr_39032[(16)] = inst_38848__$1);

(statearr_39032[(17)] = inst_38849__$1);

return statearr_39032;
})();
var statearr_39033_40766 = state_38982__$1;
(statearr_39033_40766[(2)] = null);

(statearr_39033_40766[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (21))){
var inst_38901 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39037_40769 = state_38982__$1;
(statearr_39037_40769[(2)] = inst_38901);

(statearr_39037_40769[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (31))){
var inst_38927 = (state_38982[(10)]);
var inst_38931 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_38927);
var state_38982__$1 = state_38982;
var statearr_39040_40771 = state_38982__$1;
(statearr_39040_40771[(2)] = inst_38931);

(statearr_39040_40771[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (32))){
var inst_38922 = (state_38982[(9)]);
var inst_38919 = (state_38982[(19)]);
var inst_38920 = (state_38982[(12)]);
var inst_38921 = (state_38982[(20)]);
var inst_38933 = (state_38982[(2)]);
var inst_38934 = (inst_38922 + (1));
var tmp39034 = inst_38919;
var tmp39035 = inst_38920;
var tmp39036 = inst_38921;
var inst_38919__$1 = tmp39034;
var inst_38920__$1 = tmp39035;
var inst_38921__$1 = tmp39036;
var inst_38922__$1 = inst_38934;
var state_38982__$1 = (function (){var statearr_39047 = state_38982;
(statearr_39047[(9)] = inst_38922__$1);

(statearr_39047[(19)] = inst_38919__$1);

(statearr_39047[(21)] = inst_38933);

(statearr_39047[(12)] = inst_38920__$1);

(statearr_39047[(20)] = inst_38921__$1);

return statearr_39047;
})();
var statearr_39048_40777 = state_38982__$1;
(statearr_39048_40777[(2)] = null);

(statearr_39048_40777[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (40))){
var inst_38946 = (state_38982[(22)]);
var inst_38951 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_38946);
var state_38982__$1 = state_38982;
var statearr_39049_40779 = state_38982__$1;
(statearr_39049_40779[(2)] = inst_38951);

(statearr_39049_40779[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (33))){
var inst_38937 = (state_38982[(23)]);
var inst_38939 = cljs.core.chunked_seq_QMARK_(inst_38937);
var state_38982__$1 = state_38982;
if(inst_38939){
var statearr_39051_40780 = state_38982__$1;
(statearr_39051_40780[(1)] = (36));

} else {
var statearr_39052_40781 = state_38982__$1;
(statearr_39052_40781[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (13))){
var inst_38859 = (state_38982[(24)]);
var inst_38865 = cljs.core.async.close_BANG_(inst_38859);
var state_38982__$1 = state_38982;
var statearr_39055_40782 = state_38982__$1;
(statearr_39055_40782[(2)] = inst_38865);

(statearr_39055_40782[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (22))){
var inst_38888 = (state_38982[(8)]);
var inst_38894 = cljs.core.async.close_BANG_(inst_38888);
var state_38982__$1 = state_38982;
var statearr_39057_40783 = state_38982__$1;
(statearr_39057_40783[(2)] = inst_38894);

(statearr_39057_40783[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (36))){
var inst_38937 = (state_38982[(23)]);
var inst_38941 = cljs.core.chunk_first(inst_38937);
var inst_38942 = cljs.core.chunk_rest(inst_38937);
var inst_38943 = cljs.core.count(inst_38941);
var inst_38919 = inst_38942;
var inst_38920 = inst_38941;
var inst_38921 = inst_38943;
var inst_38922 = (0);
var state_38982__$1 = (function (){var statearr_39059 = state_38982;
(statearr_39059[(9)] = inst_38922);

(statearr_39059[(19)] = inst_38919);

(statearr_39059[(12)] = inst_38920);

(statearr_39059[(20)] = inst_38921);

return statearr_39059;
})();
var statearr_39060_40786 = state_38982__$1;
(statearr_39060_40786[(2)] = null);

(statearr_39060_40786[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (41))){
var inst_38937 = (state_38982[(23)]);
var inst_38953 = (state_38982[(2)]);
var inst_38955 = cljs.core.next(inst_38937);
var inst_38919 = inst_38955;
var inst_38920 = null;
var inst_38921 = (0);
var inst_38922 = (0);
var state_38982__$1 = (function (){var statearr_39065 = state_38982;
(statearr_39065[(9)] = inst_38922);

(statearr_39065[(19)] = inst_38919);

(statearr_39065[(25)] = inst_38953);

(statearr_39065[(12)] = inst_38920);

(statearr_39065[(20)] = inst_38921);

return statearr_39065;
})();
var statearr_39070_40787 = state_38982__$1;
(statearr_39070_40787[(2)] = null);

(statearr_39070_40787[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (43))){
var state_38982__$1 = state_38982;
var statearr_39072_40789 = state_38982__$1;
(statearr_39072_40789[(2)] = null);

(statearr_39072_40789[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (29))){
var inst_38964 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39074_40791 = state_38982__$1;
(statearr_39074_40791[(2)] = inst_38964);

(statearr_39074_40791[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (44))){
var inst_38974 = (state_38982[(2)]);
var state_38982__$1 = (function (){var statearr_39076 = state_38982;
(statearr_39076[(26)] = inst_38974);

return statearr_39076;
})();
var statearr_39078_40793 = state_38982__$1;
(statearr_39078_40793[(2)] = null);

(statearr_39078_40793[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (6))){
var inst_38911 = (state_38982[(27)]);
var inst_38910 = cljs.core.deref(cs);
var inst_38911__$1 = cljs.core.keys(inst_38910);
var inst_38912 = cljs.core.count(inst_38911__$1);
var inst_38913 = cljs.core.reset_BANG_(dctr,inst_38912);
var inst_38918 = cljs.core.seq(inst_38911__$1);
var inst_38919 = inst_38918;
var inst_38920 = null;
var inst_38921 = (0);
var inst_38922 = (0);
var state_38982__$1 = (function (){var statearr_39081 = state_38982;
(statearr_39081[(27)] = inst_38911__$1);

(statearr_39081[(28)] = inst_38913);

(statearr_39081[(9)] = inst_38922);

(statearr_39081[(19)] = inst_38919);

(statearr_39081[(12)] = inst_38920);

(statearr_39081[(20)] = inst_38921);

return statearr_39081;
})();
var statearr_39086_40795 = state_38982__$1;
(statearr_39086_40795[(2)] = null);

(statearr_39086_40795[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (28))){
var inst_38937 = (state_38982[(23)]);
var inst_38919 = (state_38982[(19)]);
var inst_38937__$1 = cljs.core.seq(inst_38919);
var state_38982__$1 = (function (){var statearr_39091 = state_38982;
(statearr_39091[(23)] = inst_38937__$1);

return statearr_39091;
})();
if(inst_38937__$1){
var statearr_39092_40796 = state_38982__$1;
(statearr_39092_40796[(1)] = (33));

} else {
var statearr_39094_40797 = state_38982__$1;
(statearr_39094_40797[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (25))){
var inst_38922 = (state_38982[(9)]);
var inst_38921 = (state_38982[(20)]);
var inst_38924 = (inst_38922 < inst_38921);
var inst_38925 = inst_38924;
var state_38982__$1 = state_38982;
if(cljs.core.truth_(inst_38925)){
var statearr_39101_40799 = state_38982__$1;
(statearr_39101_40799[(1)] = (27));

} else {
var statearr_39103_40800 = state_38982__$1;
(statearr_39103_40800[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (34))){
var state_38982__$1 = state_38982;
var statearr_39104_40805 = state_38982__$1;
(statearr_39104_40805[(2)] = null);

(statearr_39104_40805[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (17))){
var state_38982__$1 = state_38982;
var statearr_39109_40811 = state_38982__$1;
(statearr_39109_40811[(2)] = null);

(statearr_39109_40811[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (3))){
var inst_38979 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38982__$1,inst_38979);
} else {
if((state_val_38984 === (12))){
var inst_38906 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39115_40816 = state_38982__$1;
(statearr_39115_40816[(2)] = inst_38906);

(statearr_39115_40816[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (2))){
var state_38982__$1 = state_38982;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38982__$1,(4),ch);
} else {
if((state_val_38984 === (23))){
var state_38982__$1 = state_38982;
var statearr_39119_40818 = state_38982__$1;
(statearr_39119_40818[(2)] = null);

(statearr_39119_40818[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (35))){
var inst_38962 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39121_40819 = state_38982__$1;
(statearr_39121_40819[(2)] = inst_38962);

(statearr_39121_40819[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (19))){
var inst_38872 = (state_38982[(7)]);
var inst_38879 = cljs.core.chunk_first(inst_38872);
var inst_38880 = cljs.core.chunk_rest(inst_38872);
var inst_38881 = cljs.core.count(inst_38879);
var inst_38847 = inst_38880;
var inst_38848 = inst_38879;
var inst_38849 = inst_38881;
var inst_38850 = (0);
var state_38982__$1 = (function (){var statearr_39124 = state_38982;
(statearr_39124[(13)] = inst_38847);

(statearr_39124[(15)] = inst_38850);

(statearr_39124[(16)] = inst_38848);

(statearr_39124[(17)] = inst_38849);

return statearr_39124;
})();
var statearr_39127_40820 = state_38982__$1;
(statearr_39127_40820[(2)] = null);

(statearr_39127_40820[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (11))){
var inst_38847 = (state_38982[(13)]);
var inst_38872 = (state_38982[(7)]);
var inst_38872__$1 = cljs.core.seq(inst_38847);
var state_38982__$1 = (function (){var statearr_39132 = state_38982;
(statearr_39132[(7)] = inst_38872__$1);

return statearr_39132;
})();
if(inst_38872__$1){
var statearr_39133_40825 = state_38982__$1;
(statearr_39133_40825[(1)] = (16));

} else {
var statearr_39134_40826 = state_38982__$1;
(statearr_39134_40826[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (9))){
var inst_38908 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39137_40827 = state_38982__$1;
(statearr_39137_40827[(2)] = inst_38908);

(statearr_39137_40827[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (5))){
var inst_38845 = cljs.core.deref(cs);
var inst_38846 = cljs.core.seq(inst_38845);
var inst_38847 = inst_38846;
var inst_38848 = null;
var inst_38849 = (0);
var inst_38850 = (0);
var state_38982__$1 = (function (){var statearr_39141 = state_38982;
(statearr_39141[(13)] = inst_38847);

(statearr_39141[(15)] = inst_38850);

(statearr_39141[(16)] = inst_38848);

(statearr_39141[(17)] = inst_38849);

return statearr_39141;
})();
var statearr_39142_40833 = state_38982__$1;
(statearr_39142_40833[(2)] = null);

(statearr_39142_40833[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (14))){
var state_38982__$1 = state_38982;
var statearr_39144_40834 = state_38982__$1;
(statearr_39144_40834[(2)] = null);

(statearr_39144_40834[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (45))){
var inst_38971 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39151_40835 = state_38982__$1;
(statearr_39151_40835[(2)] = inst_38971);

(statearr_39151_40835[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (26))){
var inst_38911 = (state_38982[(27)]);
var inst_38966 = (state_38982[(2)]);
var inst_38967 = cljs.core.seq(inst_38911);
var state_38982__$1 = (function (){var statearr_39153 = state_38982;
(statearr_39153[(29)] = inst_38966);

return statearr_39153;
})();
if(inst_38967){
var statearr_39154_40838 = state_38982__$1;
(statearr_39154_40838[(1)] = (42));

} else {
var statearr_39155_40840 = state_38982__$1;
(statearr_39155_40840[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (16))){
var inst_38872 = (state_38982[(7)]);
var inst_38877 = cljs.core.chunked_seq_QMARK_(inst_38872);
var state_38982__$1 = state_38982;
if(inst_38877){
var statearr_39157_40844 = state_38982__$1;
(statearr_39157_40844[(1)] = (19));

} else {
var statearr_39158_40845 = state_38982__$1;
(statearr_39158_40845[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (38))){
var inst_38959 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39159_40846 = state_38982__$1;
(statearr_39159_40846[(2)] = inst_38959);

(statearr_39159_40846[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (30))){
var state_38982__$1 = state_38982;
var statearr_39164_40847 = state_38982__$1;
(statearr_39164_40847[(2)] = null);

(statearr_39164_40847[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (10))){
var inst_38850 = (state_38982[(15)]);
var inst_38848 = (state_38982[(16)]);
var inst_38858 = cljs.core._nth(inst_38848,inst_38850);
var inst_38859 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_38858,(0),null);
var inst_38860 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_38858,(1),null);
var state_38982__$1 = (function (){var statearr_39169 = state_38982;
(statearr_39169[(24)] = inst_38859);

return statearr_39169;
})();
if(cljs.core.truth_(inst_38860)){
var statearr_39171_40853 = state_38982__$1;
(statearr_39171_40853[(1)] = (13));

} else {
var statearr_39173_40854 = state_38982__$1;
(statearr_39173_40854[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (18))){
var inst_38904 = (state_38982[(2)]);
var state_38982__$1 = state_38982;
var statearr_39175_40859 = state_38982__$1;
(statearr_39175_40859[(2)] = inst_38904);

(statearr_39175_40859[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (42))){
var state_38982__$1 = state_38982;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38982__$1,(45),dchan);
} else {
if((state_val_38984 === (37))){
var inst_38937 = (state_38982[(23)]);
var inst_38946 = (state_38982[(22)]);
var inst_38838 = (state_38982[(11)]);
var inst_38946__$1 = cljs.core.first(inst_38937);
var inst_38948 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_38946__$1,inst_38838,done);
var state_38982__$1 = (function (){var statearr_39176 = state_38982;
(statearr_39176[(22)] = inst_38946__$1);

return statearr_39176;
})();
if(cljs.core.truth_(inst_38948)){
var statearr_39180_40860 = state_38982__$1;
(statearr_39180_40860[(1)] = (39));

} else {
var statearr_39182_40861 = state_38982__$1;
(statearr_39182_40861[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38984 === (8))){
var inst_38850 = (state_38982[(15)]);
var inst_38849 = (state_38982[(17)]);
var inst_38852 = (inst_38850 < inst_38849);
var inst_38853 = inst_38852;
var state_38982__$1 = state_38982;
if(cljs.core.truth_(inst_38853)){
var statearr_39187_40862 = state_38982__$1;
(statearr_39187_40862[(1)] = (10));

} else {
var statearr_39188_40863 = state_38982__$1;
(statearr_39188_40863[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__37781__auto__ = null;
var cljs$core$async$mult_$_state_machine__37781__auto____0 = (function (){
var statearr_39192 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39192[(0)] = cljs$core$async$mult_$_state_machine__37781__auto__);

(statearr_39192[(1)] = (1));

return statearr_39192;
});
var cljs$core$async$mult_$_state_machine__37781__auto____1 = (function (state_38982){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_38982);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e39193){var ex__37784__auto__ = e39193;
var statearr_39194_40865 = state_38982;
(statearr_39194_40865[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_38982[(4)]))){
var statearr_39197_40866 = state_38982;
(statearr_39197_40866[(1)] = cljs.core.first((state_38982[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40867 = state_38982;
state_38982 = G__40867;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__37781__auto__ = function(state_38982){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__37781__auto____1.call(this,state_38982);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__37781__auto____0;
cljs$core$async$mult_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__37781__auto____1;
return cljs$core$async$mult_$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_39203 = f__38028__auto__();
(statearr_39203[(6)] = c__38027__auto___40753);

return statearr_39203;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__39209 = arguments.length;
switch (G__39209) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_40870 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_40870(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_40871 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_40871(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_40873 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_40873(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_40874 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null, m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null, m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_40874(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_40895 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null, m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null, m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_40895(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___40902 = arguments.length;
var i__5727__auto___40903 = (0);
while(true){
if((i__5727__auto___40903 < len__5726__auto___40902)){
args__5732__auto__.push((arguments[i__5727__auto___40903]));

var G__40904 = (i__5727__auto___40903 + (1));
i__5727__auto___40903 = G__40904;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__39268){
var map__39269 = p__39268;
var map__39269__$1 = cljs.core.__destructure_map(map__39269);
var opts = map__39269__$1;
var statearr_39270_40909 = state;
(statearr_39270_40909[(1)] = cont_block);


var temp__5823__auto__ = cljs.core.async.do_alts((function (val){
var statearr_39274_40913 = state;
(statearr_39274_40913[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5823__auto__)){
var cb = temp__5823__auto__;
var statearr_39276_40914 = state;
(statearr_39276_40914[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq39260){
var G__39261 = cljs.core.first(seq39260);
var seq39260__$1 = cljs.core.next(seq39260);
var G__39262 = cljs.core.first(seq39260__$1);
var seq39260__$2 = cljs.core.next(seq39260__$1);
var G__39263 = cljs.core.first(seq39260__$2);
var seq39260__$3 = cljs.core.next(seq39260__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39261,G__39262,G__39263,seq39260__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39286 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta39287){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta39287 = meta39287;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39288,meta39287__$1){
var self__ = this;
var _39288__$1 = this;
return (new cljs.core.async.t_cljs$core$async39286(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta39287__$1));
}));

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39288){
var self__ = this;
var _39288__$1 = this;
return self__.meta39287;
}));

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39286.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null, mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39286.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta39287","meta39287",-845789404,null)], null);
}));

(cljs.core.async.t_cljs$core$async39286.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39286.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39286");

(cljs.core.async.t_cljs$core$async39286.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39286");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39286.
 */
cljs.core.async.__GT_t_cljs$core$async39286 = (function cljs$core$async$__GT_t_cljs$core$async39286(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta39287){
return (new cljs.core.async.t_cljs$core$async39286(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta39287));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null, v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async39286(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__38027__auto___40975 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_39380){
var state_val_39381 = (state_39380[(1)]);
if((state_val_39381 === (7))){
var inst_39333 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
if(cljs.core.truth_(inst_39333)){
var statearr_39386_40979 = state_39380__$1;
(statearr_39386_40979[(1)] = (8));

} else {
var statearr_39387_40980 = state_39380__$1;
(statearr_39387_40980[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (20))){
var inst_39326 = (state_39380[(7)]);
var state_39380__$1 = state_39380;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39380__$1,(23),out,inst_39326);
} else {
if((state_val_39381 === (1))){
var inst_39309 = calc_state();
var inst_39310 = cljs.core.__destructure_map(inst_39309);
var inst_39311 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39310,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_39312 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39310,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_39313 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39310,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_39314 = inst_39309;
var state_39380__$1 = (function (){var statearr_39389 = state_39380;
(statearr_39389[(8)] = inst_39314);

(statearr_39389[(9)] = inst_39313);

(statearr_39389[(10)] = inst_39312);

(statearr_39389[(11)] = inst_39311);

return statearr_39389;
})();
var statearr_39390_40989 = state_39380__$1;
(statearr_39390_40989[(2)] = null);

(statearr_39390_40989[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (24))){
var inst_39317 = (state_39380[(12)]);
var inst_39314 = inst_39317;
var state_39380__$1 = (function (){var statearr_39394 = state_39380;
(statearr_39394[(8)] = inst_39314);

return statearr_39394;
})();
var statearr_39396_41001 = state_39380__$1;
(statearr_39396_41001[(2)] = null);

(statearr_39396_41001[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (4))){
var inst_39326 = (state_39380[(7)]);
var inst_39328 = (state_39380[(13)]);
var inst_39325 = (state_39380[(2)]);
var inst_39326__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39325,(0),null);
var inst_39327 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39325,(1),null);
var inst_39328__$1 = (inst_39326__$1 == null);
var state_39380__$1 = (function (){var statearr_39400 = state_39380;
(statearr_39400[(14)] = inst_39327);

(statearr_39400[(7)] = inst_39326__$1);

(statearr_39400[(13)] = inst_39328__$1);

return statearr_39400;
})();
if(cljs.core.truth_(inst_39328__$1)){
var statearr_39402_41008 = state_39380__$1;
(statearr_39402_41008[(1)] = (5));

} else {
var statearr_39403_41009 = state_39380__$1;
(statearr_39403_41009[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (15))){
var inst_39351 = (state_39380[(15)]);
var inst_39318 = (state_39380[(16)]);
var inst_39351__$1 = cljs.core.empty_QMARK_(inst_39318);
var state_39380__$1 = (function (){var statearr_39404 = state_39380;
(statearr_39404[(15)] = inst_39351__$1);

return statearr_39404;
})();
if(inst_39351__$1){
var statearr_39405_41011 = state_39380__$1;
(statearr_39405_41011[(1)] = (17));

} else {
var statearr_39406_41012 = state_39380__$1;
(statearr_39406_41012[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (21))){
var inst_39317 = (state_39380[(12)]);
var inst_39314 = inst_39317;
var state_39380__$1 = (function (){var statearr_39407 = state_39380;
(statearr_39407[(8)] = inst_39314);

return statearr_39407;
})();
var statearr_39408_41013 = state_39380__$1;
(statearr_39408_41013[(2)] = null);

(statearr_39408_41013[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (13))){
var inst_39340 = (state_39380[(2)]);
var inst_39341 = calc_state();
var inst_39314 = inst_39341;
var state_39380__$1 = (function (){var statearr_39410 = state_39380;
(statearr_39410[(17)] = inst_39340);

(statearr_39410[(8)] = inst_39314);

return statearr_39410;
})();
var statearr_39411_41014 = state_39380__$1;
(statearr_39411_41014[(2)] = null);

(statearr_39411_41014[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (22))){
var inst_39371 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
var statearr_39412_41015 = state_39380__$1;
(statearr_39412_41015[(2)] = inst_39371);

(statearr_39412_41015[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (6))){
var inst_39327 = (state_39380[(14)]);
var inst_39331 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_39327,change);
var state_39380__$1 = state_39380;
var statearr_39417_41016 = state_39380__$1;
(statearr_39417_41016[(2)] = inst_39331);

(statearr_39417_41016[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (25))){
var state_39380__$1 = state_39380;
var statearr_39421_41017 = state_39380__$1;
(statearr_39421_41017[(2)] = null);

(statearr_39421_41017[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (17))){
var inst_39327 = (state_39380[(14)]);
var inst_39319 = (state_39380[(18)]);
var inst_39353 = (inst_39319.cljs$core$IFn$_invoke$arity$1 ? inst_39319.cljs$core$IFn$_invoke$arity$1(inst_39327) : inst_39319.call(null, inst_39327));
var inst_39354 = cljs.core.not(inst_39353);
var state_39380__$1 = state_39380;
var statearr_39422_41018 = state_39380__$1;
(statearr_39422_41018[(2)] = inst_39354);

(statearr_39422_41018[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (3))){
var inst_39375 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39380__$1,inst_39375);
} else {
if((state_val_39381 === (12))){
var state_39380__$1 = state_39380;
var statearr_39424_41020 = state_39380__$1;
(statearr_39424_41020[(2)] = null);

(statearr_39424_41020[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (2))){
var inst_39314 = (state_39380[(8)]);
var inst_39317 = (state_39380[(12)]);
var inst_39317__$1 = cljs.core.__destructure_map(inst_39314);
var inst_39318 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39317__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_39319 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39317__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_39320 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39317__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_39380__$1 = (function (){var statearr_39432 = state_39380;
(statearr_39432[(12)] = inst_39317__$1);

(statearr_39432[(16)] = inst_39318);

(statearr_39432[(18)] = inst_39319);

return statearr_39432;
})();
return cljs.core.async.ioc_alts_BANG_(state_39380__$1,(4),inst_39320);
} else {
if((state_val_39381 === (23))){
var inst_39362 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
if(cljs.core.truth_(inst_39362)){
var statearr_39434_41025 = state_39380__$1;
(statearr_39434_41025[(1)] = (24));

} else {
var statearr_39435_41026 = state_39380__$1;
(statearr_39435_41026[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (19))){
var inst_39357 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
var statearr_39436_41028 = state_39380__$1;
(statearr_39436_41028[(2)] = inst_39357);

(statearr_39436_41028[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (11))){
var inst_39327 = (state_39380[(14)]);
var inst_39337 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_39327);
var state_39380__$1 = state_39380;
var statearr_39437_41029 = state_39380__$1;
(statearr_39437_41029[(2)] = inst_39337);

(statearr_39437_41029[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (9))){
var inst_39327 = (state_39380[(14)]);
var inst_39348 = (state_39380[(19)]);
var inst_39318 = (state_39380[(16)]);
var inst_39348__$1 = (inst_39318.cljs$core$IFn$_invoke$arity$1 ? inst_39318.cljs$core$IFn$_invoke$arity$1(inst_39327) : inst_39318.call(null, inst_39327));
var state_39380__$1 = (function (){var statearr_39442 = state_39380;
(statearr_39442[(19)] = inst_39348__$1);

return statearr_39442;
})();
if(cljs.core.truth_(inst_39348__$1)){
var statearr_39443_41035 = state_39380__$1;
(statearr_39443_41035[(1)] = (14));

} else {
var statearr_39444_41036 = state_39380__$1;
(statearr_39444_41036[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (5))){
var inst_39328 = (state_39380[(13)]);
var state_39380__$1 = state_39380;
var statearr_39445_41037 = state_39380__$1;
(statearr_39445_41037[(2)] = inst_39328);

(statearr_39445_41037[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (14))){
var inst_39348 = (state_39380[(19)]);
var state_39380__$1 = state_39380;
var statearr_39446_41038 = state_39380__$1;
(statearr_39446_41038[(2)] = inst_39348);

(statearr_39446_41038[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (26))){
var inst_39367 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
var statearr_39447_41040 = state_39380__$1;
(statearr_39447_41040[(2)] = inst_39367);

(statearr_39447_41040[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (16))){
var inst_39359 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
if(cljs.core.truth_(inst_39359)){
var statearr_39452_41044 = state_39380__$1;
(statearr_39452_41044[(1)] = (20));

} else {
var statearr_39453_41046 = state_39380__$1;
(statearr_39453_41046[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (10))){
var inst_39373 = (state_39380[(2)]);
var state_39380__$1 = state_39380;
var statearr_39454_41052 = state_39380__$1;
(statearr_39454_41052[(2)] = inst_39373);

(statearr_39454_41052[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (18))){
var inst_39351 = (state_39380[(15)]);
var state_39380__$1 = state_39380;
var statearr_39456_41054 = state_39380__$1;
(statearr_39456_41054[(2)] = inst_39351);

(statearr_39456_41054[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39381 === (8))){
var inst_39326 = (state_39380[(7)]);
var inst_39335 = (inst_39326 == null);
var state_39380__$1 = state_39380;
if(cljs.core.truth_(inst_39335)){
var statearr_39457_41055 = state_39380__$1;
(statearr_39457_41055[(1)] = (11));

} else {
var statearr_39458_41056 = state_39380__$1;
(statearr_39458_41056[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__37781__auto__ = null;
var cljs$core$async$mix_$_state_machine__37781__auto____0 = (function (){
var statearr_39459 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39459[(0)] = cljs$core$async$mix_$_state_machine__37781__auto__);

(statearr_39459[(1)] = (1));

return statearr_39459;
});
var cljs$core$async$mix_$_state_machine__37781__auto____1 = (function (state_39380){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_39380);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e39460){var ex__37784__auto__ = e39460;
var statearr_39461_41077 = state_39380;
(statearr_39461_41077[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_39380[(4)]))){
var statearr_39462_41079 = state_39380;
(statearr_39462_41079[(1)] = cljs.core.first((state_39380[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41084 = state_39380;
state_39380 = G__41084;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__37781__auto__ = function(state_39380){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__37781__auto____1.call(this,state_39380);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__37781__auto____0;
cljs$core$async$mix_$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__37781__auto____1;
return cljs$core$async$mix_$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_39463 = f__38028__auto__();
(statearr_39463[(6)] = c__38027__auto___40975);

return statearr_39463;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_41086 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null, p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null, p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_41086(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_41087 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null, p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null, p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_41087(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_41098 = (function() {
var G__41099 = null;
var G__41099__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null, p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null, p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__41099__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null, p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null, p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__41099 = function(p,v){
switch(arguments.length){
case 1:
return G__41099__1.call(this,p);
case 2:
return G__41099__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__41099.cljs$core$IFn$_invoke$arity$1 = G__41099__1;
G__41099.cljs$core$IFn$_invoke$arity$2 = G__41099__2;
return G__41099;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__39467 = arguments.length;
switch (G__39467) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_41098(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_41098(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39473 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta39474){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta39474 = meta39474;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39475,meta39474__$1){
var self__ = this;
var _39475__$1 = this;
return (new cljs.core.async.t_cljs$core$async39473(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta39474__$1));
}));

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39475){
var self__ = this;
var _39475__$1 = this;
return self__.meta39474;
}));

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null, topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5823__auto__)){
var m = temp__5823__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async39473.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async39473.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta39474","meta39474",909368645,null)], null);
}));

(cljs.core.async.t_cljs$core$async39473.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39473.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39473");

(cljs.core.async.t_cljs$core$async39473.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39473");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39473.
 */
cljs.core.async.__GT_t_cljs$core$async39473 = (function cljs$core$async$__GT_t_cljs$core$async39473(ch,topic_fn,buf_fn,mults,ensure_mult,meta39474){
return (new cljs.core.async.t_cljs$core$async39473(ch,topic_fn,buf_fn,mults,ensure_mult,meta39474));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__39470 = arguments.length;
switch (G__39470) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__39468_SHARP_){
if(cljs.core.truth_((p1__39468_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__39468_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__39468_SHARP_.call(null, topic)))){
return p1__39468_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__39468_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null, topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async39473(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__38027__auto___41168 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_39551){
var state_val_39552 = (state_39551[(1)]);
if((state_val_39552 === (7))){
var inst_39547 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
var statearr_39553_41176 = state_39551__$1;
(statearr_39553_41176[(2)] = inst_39547);

(statearr_39553_41176[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (20))){
var state_39551__$1 = state_39551;
var statearr_39554_41182 = state_39551__$1;
(statearr_39554_41182[(2)] = null);

(statearr_39554_41182[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (1))){
var state_39551__$1 = state_39551;
var statearr_39555_41184 = state_39551__$1;
(statearr_39555_41184[(2)] = null);

(statearr_39555_41184[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (24))){
var inst_39530 = (state_39551[(7)]);
var inst_39539 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_39530);
var state_39551__$1 = state_39551;
var statearr_39556_41190 = state_39551__$1;
(statearr_39556_41190[(2)] = inst_39539);

(statearr_39556_41190[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (4))){
var inst_39482 = (state_39551[(8)]);
var inst_39482__$1 = (state_39551[(2)]);
var inst_39483 = (inst_39482__$1 == null);
var state_39551__$1 = (function (){var statearr_39559 = state_39551;
(statearr_39559[(8)] = inst_39482__$1);

return statearr_39559;
})();
if(cljs.core.truth_(inst_39483)){
var statearr_39560_41194 = state_39551__$1;
(statearr_39560_41194[(1)] = (5));

} else {
var statearr_39561_41195 = state_39551__$1;
(statearr_39561_41195[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (15))){
var inst_39524 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
var statearr_39563_41196 = state_39551__$1;
(statearr_39563_41196[(2)] = inst_39524);

(statearr_39563_41196[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (21))){
var inst_39544 = (state_39551[(2)]);
var state_39551__$1 = (function (){var statearr_39567 = state_39551;
(statearr_39567[(9)] = inst_39544);

return statearr_39567;
})();
var statearr_39568_41197 = state_39551__$1;
(statearr_39568_41197[(2)] = null);

(statearr_39568_41197[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (13))){
var inst_39506 = (state_39551[(10)]);
var inst_39508 = cljs.core.chunked_seq_QMARK_(inst_39506);
var state_39551__$1 = state_39551;
if(inst_39508){
var statearr_39569_41198 = state_39551__$1;
(statearr_39569_41198[(1)] = (16));

} else {
var statearr_39570_41199 = state_39551__$1;
(statearr_39570_41199[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (22))){
var inst_39536 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
if(cljs.core.truth_(inst_39536)){
var statearr_39571_41202 = state_39551__$1;
(statearr_39571_41202[(1)] = (23));

} else {
var statearr_39573_41203 = state_39551__$1;
(statearr_39573_41203[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (6))){
var inst_39532 = (state_39551[(11)]);
var inst_39482 = (state_39551[(8)]);
var inst_39530 = (state_39551[(7)]);
var inst_39530__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_39482) : topic_fn.call(null, inst_39482));
var inst_39531 = cljs.core.deref(mults);
var inst_39532__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39531,inst_39530__$1);
var state_39551__$1 = (function (){var statearr_39578 = state_39551;
(statearr_39578[(11)] = inst_39532__$1);

(statearr_39578[(7)] = inst_39530__$1);

return statearr_39578;
})();
if(cljs.core.truth_(inst_39532__$1)){
var statearr_39579_41207 = state_39551__$1;
(statearr_39579_41207[(1)] = (19));

} else {
var statearr_39580_41208 = state_39551__$1;
(statearr_39580_41208[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (25))){
var inst_39541 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
var statearr_39581_41209 = state_39551__$1;
(statearr_39581_41209[(2)] = inst_39541);

(statearr_39581_41209[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (17))){
var inst_39506 = (state_39551[(10)]);
var inst_39515 = cljs.core.first(inst_39506);
var inst_39516 = cljs.core.async.muxch_STAR_(inst_39515);
var inst_39517 = cljs.core.async.close_BANG_(inst_39516);
var inst_39518 = cljs.core.next(inst_39506);
var inst_39492 = inst_39518;
var inst_39493 = null;
var inst_39494 = (0);
var inst_39495 = (0);
var state_39551__$1 = (function (){var statearr_39582 = state_39551;
(statearr_39582[(12)] = inst_39493);

(statearr_39582[(13)] = inst_39492);

(statearr_39582[(14)] = inst_39494);

(statearr_39582[(15)] = inst_39517);

(statearr_39582[(16)] = inst_39495);

return statearr_39582;
})();
var statearr_39583_41211 = state_39551__$1;
(statearr_39583_41211[(2)] = null);

(statearr_39583_41211[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (3))){
var inst_39549 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39551__$1,inst_39549);
} else {
if((state_val_39552 === (12))){
var inst_39526 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
var statearr_39584_41212 = state_39551__$1;
(statearr_39584_41212[(2)] = inst_39526);

(statearr_39584_41212[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (2))){
var state_39551__$1 = state_39551;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39551__$1,(4),ch);
} else {
if((state_val_39552 === (23))){
var state_39551__$1 = state_39551;
var statearr_39588_41213 = state_39551__$1;
(statearr_39588_41213[(2)] = null);

(statearr_39588_41213[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (19))){
var inst_39532 = (state_39551[(11)]);
var inst_39482 = (state_39551[(8)]);
var inst_39534 = cljs.core.async.muxch_STAR_(inst_39532);
var state_39551__$1 = state_39551;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39551__$1,(22),inst_39534,inst_39482);
} else {
if((state_val_39552 === (11))){
var inst_39492 = (state_39551[(13)]);
var inst_39506 = (state_39551[(10)]);
var inst_39506__$1 = cljs.core.seq(inst_39492);
var state_39551__$1 = (function (){var statearr_39589 = state_39551;
(statearr_39589[(10)] = inst_39506__$1);

return statearr_39589;
})();
if(inst_39506__$1){
var statearr_39590_41215 = state_39551__$1;
(statearr_39590_41215[(1)] = (13));

} else {
var statearr_39591_41216 = state_39551__$1;
(statearr_39591_41216[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (9))){
var inst_39528 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
var statearr_39592_41217 = state_39551__$1;
(statearr_39592_41217[(2)] = inst_39528);

(statearr_39592_41217[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (5))){
var inst_39489 = cljs.core.deref(mults);
var inst_39490 = cljs.core.vals(inst_39489);
var inst_39491 = cljs.core.seq(inst_39490);
var inst_39492 = inst_39491;
var inst_39493 = null;
var inst_39494 = (0);
var inst_39495 = (0);
var state_39551__$1 = (function (){var statearr_39593 = state_39551;
(statearr_39593[(12)] = inst_39493);

(statearr_39593[(13)] = inst_39492);

(statearr_39593[(14)] = inst_39494);

(statearr_39593[(16)] = inst_39495);

return statearr_39593;
})();
var statearr_39600_41218 = state_39551__$1;
(statearr_39600_41218[(2)] = null);

(statearr_39600_41218[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (14))){
var state_39551__$1 = state_39551;
var statearr_39611_41219 = state_39551__$1;
(statearr_39611_41219[(2)] = null);

(statearr_39611_41219[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (16))){
var inst_39506 = (state_39551[(10)]);
var inst_39510 = cljs.core.chunk_first(inst_39506);
var inst_39511 = cljs.core.chunk_rest(inst_39506);
var inst_39512 = cljs.core.count(inst_39510);
var inst_39492 = inst_39511;
var inst_39493 = inst_39510;
var inst_39494 = inst_39512;
var inst_39495 = (0);
var state_39551__$1 = (function (){var statearr_39612 = state_39551;
(statearr_39612[(12)] = inst_39493);

(statearr_39612[(13)] = inst_39492);

(statearr_39612[(14)] = inst_39494);

(statearr_39612[(16)] = inst_39495);

return statearr_39612;
})();
var statearr_39613_41220 = state_39551__$1;
(statearr_39613_41220[(2)] = null);

(statearr_39613_41220[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (10))){
var inst_39493 = (state_39551[(12)]);
var inst_39492 = (state_39551[(13)]);
var inst_39494 = (state_39551[(14)]);
var inst_39495 = (state_39551[(16)]);
var inst_39500 = cljs.core._nth(inst_39493,inst_39495);
var inst_39501 = cljs.core.async.muxch_STAR_(inst_39500);
var inst_39502 = cljs.core.async.close_BANG_(inst_39501);
var inst_39503 = (inst_39495 + (1));
var tmp39602 = inst_39493;
var tmp39603 = inst_39492;
var tmp39604 = inst_39494;
var inst_39492__$1 = tmp39603;
var inst_39493__$1 = tmp39602;
var inst_39494__$1 = tmp39604;
var inst_39495__$1 = inst_39503;
var state_39551__$1 = (function (){var statearr_39620 = state_39551;
(statearr_39620[(12)] = inst_39493__$1);

(statearr_39620[(13)] = inst_39492__$1);

(statearr_39620[(14)] = inst_39494__$1);

(statearr_39620[(17)] = inst_39502);

(statearr_39620[(16)] = inst_39495__$1);

return statearr_39620;
})();
var statearr_39621_41229 = state_39551__$1;
(statearr_39621_41229[(2)] = null);

(statearr_39621_41229[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (18))){
var inst_39521 = (state_39551[(2)]);
var state_39551__$1 = state_39551;
var statearr_39629_41234 = state_39551__$1;
(statearr_39629_41234[(2)] = inst_39521);

(statearr_39629_41234[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39552 === (8))){
var inst_39494 = (state_39551[(14)]);
var inst_39495 = (state_39551[(16)]);
var inst_39497 = (inst_39495 < inst_39494);
var inst_39498 = inst_39497;
var state_39551__$1 = state_39551;
if(cljs.core.truth_(inst_39498)){
var statearr_39630_41235 = state_39551__$1;
(statearr_39630_41235[(1)] = (10));

} else {
var statearr_39631_41236 = state_39551__$1;
(statearr_39631_41236[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_39635 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39635[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_39635[(1)] = (1));

return statearr_39635;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_39551){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_39551);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e39636){var ex__37784__auto__ = e39636;
var statearr_39637_41237 = state_39551;
(statearr_39637_41237[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_39551[(4)]))){
var statearr_39641_41238 = state_39551;
(statearr_39641_41238[(1)] = cljs.core.first((state_39551[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41239 = state_39551;
state_39551 = G__41239;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_39551){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_39551);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_39642 = f__38028__auto__();
(statearr_39642[(6)] = c__38027__auto___41168);

return statearr_39642;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__39645 = arguments.length;
switch (G__39645) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__39650 = arguments.length;
switch (G__39650) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__39652 = arguments.length;
switch (G__39652) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__38027__auto___41252 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_39706){
var state_val_39707 = (state_39706[(1)]);
if((state_val_39707 === (7))){
var state_39706__$1 = state_39706;
var statearr_39712_41255 = state_39706__$1;
(statearr_39712_41255[(2)] = null);

(statearr_39712_41255[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (1))){
var state_39706__$1 = state_39706;
var statearr_39713_41256 = state_39706__$1;
(statearr_39713_41256[(2)] = null);

(statearr_39713_41256[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (4))){
var inst_39662 = (state_39706[(7)]);
var inst_39663 = (state_39706[(8)]);
var inst_39665 = (inst_39663 < inst_39662);
var state_39706__$1 = state_39706;
if(cljs.core.truth_(inst_39665)){
var statearr_39714_41257 = state_39706__$1;
(statearr_39714_41257[(1)] = (6));

} else {
var statearr_39715_41258 = state_39706__$1;
(statearr_39715_41258[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (15))){
var inst_39691 = (state_39706[(9)]);
var inst_39696 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_39691);
var state_39706__$1 = state_39706;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39706__$1,(17),out,inst_39696);
} else {
if((state_val_39707 === (13))){
var inst_39691 = (state_39706[(9)]);
var inst_39691__$1 = (state_39706[(2)]);
var inst_39692 = cljs.core.some(cljs.core.nil_QMARK_,inst_39691__$1);
var state_39706__$1 = (function (){var statearr_39716 = state_39706;
(statearr_39716[(9)] = inst_39691__$1);

return statearr_39716;
})();
if(cljs.core.truth_(inst_39692)){
var statearr_39717_41268 = state_39706__$1;
(statearr_39717_41268[(1)] = (14));

} else {
var statearr_39718_41269 = state_39706__$1;
(statearr_39718_41269[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (6))){
var state_39706__$1 = state_39706;
var statearr_39719_41270 = state_39706__$1;
(statearr_39719_41270[(2)] = null);

(statearr_39719_41270[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (17))){
var inst_39698 = (state_39706[(2)]);
var state_39706__$1 = (function (){var statearr_39721 = state_39706;
(statearr_39721[(10)] = inst_39698);

return statearr_39721;
})();
var statearr_39722_41274 = state_39706__$1;
(statearr_39722_41274[(2)] = null);

(statearr_39722_41274[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (3))){
var inst_39703 = (state_39706[(2)]);
var state_39706__$1 = state_39706;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39706__$1,inst_39703);
} else {
if((state_val_39707 === (12))){
var _ = (function (){var statearr_39723 = state_39706;
(statearr_39723[(4)] = cljs.core.rest((state_39706[(4)])));

return statearr_39723;
})();
var state_39706__$1 = state_39706;
var ex39720 = (state_39706__$1[(2)]);
var statearr_39724_41275 = state_39706__$1;
(statearr_39724_41275[(5)] = ex39720);


if((ex39720 instanceof Object)){
var statearr_39725_41279 = state_39706__$1;
(statearr_39725_41279[(1)] = (11));

(statearr_39725_41279[(5)] = null);

} else {
throw ex39720;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (2))){
var inst_39661 = cljs.core.reset_BANG_(dctr,cnt);
var inst_39662 = cnt;
var inst_39663 = (0);
var state_39706__$1 = (function (){var statearr_39726 = state_39706;
(statearr_39726[(7)] = inst_39662);

(statearr_39726[(11)] = inst_39661);

(statearr_39726[(8)] = inst_39663);

return statearr_39726;
})();
var statearr_39727_41280 = state_39706__$1;
(statearr_39727_41280[(2)] = null);

(statearr_39727_41280[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (11))){
var inst_39668 = (state_39706[(2)]);
var inst_39669 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_39706__$1 = (function (){var statearr_39728 = state_39706;
(statearr_39728[(12)] = inst_39668);

return statearr_39728;
})();
var statearr_39729_41281 = state_39706__$1;
(statearr_39729_41281[(2)] = inst_39669);

(statearr_39729_41281[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (9))){
var inst_39663 = (state_39706[(8)]);
var _ = (function (){var statearr_39730 = state_39706;
(statearr_39730[(4)] = cljs.core.cons((12),(state_39706[(4)])));

return statearr_39730;
})();
var inst_39676 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_39663) : chs__$1.call(null, inst_39663));
var inst_39678 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_39663) : done.call(null, inst_39663));
var inst_39679 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_39676,inst_39678);
var ___$1 = (function (){var statearr_39731 = state_39706;
(statearr_39731[(4)] = cljs.core.rest((state_39706[(4)])));

return statearr_39731;
})();
var state_39706__$1 = state_39706;
var statearr_39732_41283 = state_39706__$1;
(statearr_39732_41283[(2)] = inst_39679);

(statearr_39732_41283[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (5))){
var inst_39689 = (state_39706[(2)]);
var state_39706__$1 = (function (){var statearr_39733 = state_39706;
(statearr_39733[(13)] = inst_39689);

return statearr_39733;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39706__$1,(13),dchan);
} else {
if((state_val_39707 === (14))){
var inst_39694 = cljs.core.async.close_BANG_(out);
var state_39706__$1 = state_39706;
var statearr_39734_41284 = state_39706__$1;
(statearr_39734_41284[(2)] = inst_39694);

(statearr_39734_41284[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (16))){
var inst_39701 = (state_39706[(2)]);
var state_39706__$1 = state_39706;
var statearr_39735_41285 = state_39706__$1;
(statearr_39735_41285[(2)] = inst_39701);

(statearr_39735_41285[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (10))){
var inst_39663 = (state_39706[(8)]);
var inst_39682 = (state_39706[(2)]);
var inst_39683 = (inst_39663 + (1));
var inst_39663__$1 = inst_39683;
var state_39706__$1 = (function (){var statearr_39736 = state_39706;
(statearr_39736[(14)] = inst_39682);

(statearr_39736[(8)] = inst_39663__$1);

return statearr_39736;
})();
var statearr_39737_41289 = state_39706__$1;
(statearr_39737_41289[(2)] = null);

(statearr_39737_41289[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39707 === (8))){
var inst_39687 = (state_39706[(2)]);
var state_39706__$1 = state_39706;
var statearr_39738_41292 = state_39706__$1;
(statearr_39738_41292[(2)] = inst_39687);

(statearr_39738_41292[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_39739 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39739[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_39739[(1)] = (1));

return statearr_39739;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_39706){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_39706);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e39740){var ex__37784__auto__ = e39740;
var statearr_39741_41295 = state_39706;
(statearr_39741_41295[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_39706[(4)]))){
var statearr_39742_41297 = state_39706;
(statearr_39742_41297[(1)] = cljs.core.first((state_39706[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41298 = state_39706;
state_39706 = G__41298;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_39706){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_39706);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_39744 = f__38028__auto__();
(statearr_39744[(6)] = c__38027__auto___41252);

return statearr_39744;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__39750 = arguments.length;
switch (G__39750) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__38027__auto___41301 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_39783){
var state_val_39784 = (state_39783[(1)]);
if((state_val_39784 === (7))){
var inst_39763 = (state_39783[(7)]);
var inst_39762 = (state_39783[(8)]);
var inst_39762__$1 = (state_39783[(2)]);
var inst_39763__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39762__$1,(0),null);
var inst_39764 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39762__$1,(1),null);
var inst_39765 = (inst_39763__$1 == null);
var state_39783__$1 = (function (){var statearr_39787 = state_39783;
(statearr_39787[(7)] = inst_39763__$1);

(statearr_39787[(8)] = inst_39762__$1);

(statearr_39787[(9)] = inst_39764);

return statearr_39787;
})();
if(cljs.core.truth_(inst_39765)){
var statearr_39788_41302 = state_39783__$1;
(statearr_39788_41302[(1)] = (8));

} else {
var statearr_39789_41303 = state_39783__$1;
(statearr_39789_41303[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39784 === (1))){
var inst_39752 = cljs.core.vec(chs);
var inst_39753 = inst_39752;
var state_39783__$1 = (function (){var statearr_39790 = state_39783;
(statearr_39790[(10)] = inst_39753);

return statearr_39790;
})();
var statearr_39791_41306 = state_39783__$1;
(statearr_39791_41306[(2)] = null);

(statearr_39791_41306[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39784 === (4))){
var inst_39753 = (state_39783[(10)]);
var state_39783__$1 = state_39783;
return cljs.core.async.ioc_alts_BANG_(state_39783__$1,(7),inst_39753);
} else {
if((state_val_39784 === (6))){
var inst_39779 = (state_39783[(2)]);
var state_39783__$1 = state_39783;
var statearr_39792_41307 = state_39783__$1;
(statearr_39792_41307[(2)] = inst_39779);

(statearr_39792_41307[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39784 === (3))){
var inst_39781 = (state_39783[(2)]);
var state_39783__$1 = state_39783;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39783__$1,inst_39781);
} else {
if((state_val_39784 === (2))){
var inst_39753 = (state_39783[(10)]);
var inst_39755 = cljs.core.count(inst_39753);
var inst_39756 = (inst_39755 > (0));
var state_39783__$1 = state_39783;
if(cljs.core.truth_(inst_39756)){
var statearr_39794_41308 = state_39783__$1;
(statearr_39794_41308[(1)] = (4));

} else {
var statearr_39795_41311 = state_39783__$1;
(statearr_39795_41311[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39784 === (11))){
var inst_39753 = (state_39783[(10)]);
var inst_39772 = (state_39783[(2)]);
var tmp39793 = inst_39753;
var inst_39753__$1 = tmp39793;
var state_39783__$1 = (function (){var statearr_39796 = state_39783;
(statearr_39796[(11)] = inst_39772);

(statearr_39796[(10)] = inst_39753__$1);

return statearr_39796;
})();
var statearr_39797_41315 = state_39783__$1;
(statearr_39797_41315[(2)] = null);

(statearr_39797_41315[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39784 === (9))){
var inst_39763 = (state_39783[(7)]);
var state_39783__$1 = state_39783;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39783__$1,(11),out,inst_39763);
} else {
if((state_val_39784 === (5))){
var inst_39777 = cljs.core.async.close_BANG_(out);
var state_39783__$1 = state_39783;
var statearr_39799_41318 = state_39783__$1;
(statearr_39799_41318[(2)] = inst_39777);

(statearr_39799_41318[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39784 === (10))){
var inst_39775 = (state_39783[(2)]);
var state_39783__$1 = state_39783;
var statearr_39800_41319 = state_39783__$1;
(statearr_39800_41319[(2)] = inst_39775);

(statearr_39800_41319[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39784 === (8))){
var inst_39763 = (state_39783[(7)]);
var inst_39762 = (state_39783[(8)]);
var inst_39753 = (state_39783[(10)]);
var inst_39764 = (state_39783[(9)]);
var inst_39767 = (function (){var cs = inst_39753;
var vec__39758 = inst_39762;
var v = inst_39763;
var c = inst_39764;
return (function (p1__39748_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__39748_SHARP_);
});
})();
var inst_39768 = cljs.core.filterv(inst_39767,inst_39753);
var inst_39753__$1 = inst_39768;
var state_39783__$1 = (function (){var statearr_39802 = state_39783;
(statearr_39802[(10)] = inst_39753__$1);

return statearr_39802;
})();
var statearr_39803_41320 = state_39783__$1;
(statearr_39803_41320[(2)] = null);

(statearr_39803_41320[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_39804 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39804[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_39804[(1)] = (1));

return statearr_39804;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_39783){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_39783);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e39805){var ex__37784__auto__ = e39805;
var statearr_39809_41324 = state_39783;
(statearr_39809_41324[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_39783[(4)]))){
var statearr_39810_41325 = state_39783;
(statearr_39810_41325[(1)] = cljs.core.first((state_39783[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41326 = state_39783;
state_39783 = G__41326;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_39783){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_39783);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_39811 = f__38028__auto__();
(statearr_39811[(6)] = c__38027__auto___41301);

return statearr_39811;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__39813 = arguments.length;
switch (G__39813) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__38027__auto___41337 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_39837){
var state_val_39838 = (state_39837[(1)]);
if((state_val_39838 === (7))){
var inst_39819 = (state_39837[(7)]);
var inst_39819__$1 = (state_39837[(2)]);
var inst_39820 = (inst_39819__$1 == null);
var inst_39821 = cljs.core.not(inst_39820);
var state_39837__$1 = (function (){var statearr_39839 = state_39837;
(statearr_39839[(7)] = inst_39819__$1);

return statearr_39839;
})();
if(inst_39821){
var statearr_39840_41338 = state_39837__$1;
(statearr_39840_41338[(1)] = (8));

} else {
var statearr_39841_41339 = state_39837__$1;
(statearr_39841_41339[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (1))){
var inst_39814 = (0);
var state_39837__$1 = (function (){var statearr_39842 = state_39837;
(statearr_39842[(8)] = inst_39814);

return statearr_39842;
})();
var statearr_39844_41340 = state_39837__$1;
(statearr_39844_41340[(2)] = null);

(statearr_39844_41340[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (4))){
var state_39837__$1 = state_39837;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39837__$1,(7),ch);
} else {
if((state_val_39838 === (6))){
var inst_39832 = (state_39837[(2)]);
var state_39837__$1 = state_39837;
var statearr_39852_41343 = state_39837__$1;
(statearr_39852_41343[(2)] = inst_39832);

(statearr_39852_41343[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (3))){
var inst_39834 = (state_39837[(2)]);
var inst_39835 = cljs.core.async.close_BANG_(out);
var state_39837__$1 = (function (){var statearr_39853 = state_39837;
(statearr_39853[(9)] = inst_39834);

return statearr_39853;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_39837__$1,inst_39835);
} else {
if((state_val_39838 === (2))){
var inst_39814 = (state_39837[(8)]);
var inst_39816 = (inst_39814 < n);
var state_39837__$1 = state_39837;
if(cljs.core.truth_(inst_39816)){
var statearr_39854_41346 = state_39837__$1;
(statearr_39854_41346[(1)] = (4));

} else {
var statearr_39855_41347 = state_39837__$1;
(statearr_39855_41347[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (11))){
var inst_39814 = (state_39837[(8)]);
var inst_39824 = (state_39837[(2)]);
var inst_39825 = (inst_39814 + (1));
var inst_39814__$1 = inst_39825;
var state_39837__$1 = (function (){var statearr_39856 = state_39837;
(statearr_39856[(10)] = inst_39824);

(statearr_39856[(8)] = inst_39814__$1);

return statearr_39856;
})();
var statearr_39857_41349 = state_39837__$1;
(statearr_39857_41349[(2)] = null);

(statearr_39857_41349[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (9))){
var state_39837__$1 = state_39837;
var statearr_39859_41350 = state_39837__$1;
(statearr_39859_41350[(2)] = null);

(statearr_39859_41350[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (5))){
var state_39837__$1 = state_39837;
var statearr_39860_41353 = state_39837__$1;
(statearr_39860_41353[(2)] = null);

(statearr_39860_41353[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (10))){
var inst_39829 = (state_39837[(2)]);
var state_39837__$1 = state_39837;
var statearr_39862_41356 = state_39837__$1;
(statearr_39862_41356[(2)] = inst_39829);

(statearr_39862_41356[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39838 === (8))){
var inst_39819 = (state_39837[(7)]);
var state_39837__$1 = state_39837;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39837__$1,(11),out,inst_39819);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_39863 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_39863[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_39863[(1)] = (1));

return statearr_39863;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_39837){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_39837);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e39864){var ex__37784__auto__ = e39864;
var statearr_39865_41365 = state_39837;
(statearr_39865_41365[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_39837[(4)]))){
var statearr_39869_41367 = state_39837;
(statearr_39869_41367[(1)] = cljs.core.first((state_39837[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41368 = state_39837;
state_39837 = G__41368;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_39837){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_39837);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_39870 = f__38028__auto__();
(statearr_39870[(6)] = c__38027__auto___41337);

return statearr_39870;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39875 = (function (f,ch,meta39873,_,fn1,meta39876){
this.f = f;
this.ch = ch;
this.meta39873 = meta39873;
this._ = _;
this.fn1 = fn1;
this.meta39876 = meta39876;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39875.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39877,meta39876__$1){
var self__ = this;
var _39877__$1 = this;
return (new cljs.core.async.t_cljs$core$async39875(self__.f,self__.ch,self__.meta39873,self__._,self__.fn1,meta39876__$1));
}));

(cljs.core.async.t_cljs$core$async39875.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39877){
var self__ = this;
var _39877__$1 = this;
return self__.meta39876;
}));

(cljs.core.async.t_cljs$core$async39875.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39875.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async39875.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async39875.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__39871_SHARP_){
var G__39878 = (((p1__39871_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__39871_SHARP_) : self__.f.call(null, p1__39871_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__39878) : f1.call(null, G__39878));
});
}));

(cljs.core.async.t_cljs$core$async39875.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta39873","meta39873",-114714525,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async39872","cljs.core.async/t_cljs$core$async39872",-1249866570,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta39876","meta39876",-1582729429,null)], null);
}));

(cljs.core.async.t_cljs$core$async39875.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39875.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39875");

(cljs.core.async.t_cljs$core$async39875.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39875");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39875.
 */
cljs.core.async.__GT_t_cljs$core$async39875 = (function cljs$core$async$__GT_t_cljs$core$async39875(f,ch,meta39873,_,fn1,meta39876){
return (new cljs.core.async.t_cljs$core$async39875(f,ch,meta39873,_,fn1,meta39876));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39872 = (function (f,ch,meta39873){
this.f = f;
this.ch = ch;
this.meta39873 = meta39873;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39874,meta39873__$1){
var self__ = this;
var _39874__$1 = this;
return (new cljs.core.async.t_cljs$core$async39872(self__.f,self__.ch,meta39873__$1));
}));

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39874){
var self__ = this;
var _39874__$1 = this;
return self__.meta39873;
}));

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async39875(self__.f,self__.ch,self__.meta39873,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__39879 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__39879) : self__.f.call(null, G__39879));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39872.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async39872.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta39873","meta39873",-114714525,null)], null);
}));

(cljs.core.async.t_cljs$core$async39872.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39872.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39872");

(cljs.core.async.t_cljs$core$async39872.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39872");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39872.
 */
cljs.core.async.__GT_t_cljs$core$async39872 = (function cljs$core$async$__GT_t_cljs$core$async39872(f,ch,meta39873){
return (new cljs.core.async.t_cljs$core$async39872(f,ch,meta39873));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async39872(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39880 = (function (f,ch,meta39881){
this.f = f;
this.ch = ch;
this.meta39881 = meta39881;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39882,meta39881__$1){
var self__ = this;
var _39882__$1 = this;
return (new cljs.core.async.t_cljs$core$async39880(self__.f,self__.ch,meta39881__$1));
}));

(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39882){
var self__ = this;
var _39882__$1 = this;
return self__.meta39881;
}));

(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39880.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null, val)),fn1);
}));

(cljs.core.async.t_cljs$core$async39880.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta39881","meta39881",-1623544643,null)], null);
}));

(cljs.core.async.t_cljs$core$async39880.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39880.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39880");

(cljs.core.async.t_cljs$core$async39880.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39880");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39880.
 */
cljs.core.async.__GT_t_cljs$core$async39880 = (function cljs$core$async$__GT_t_cljs$core$async39880(f,ch,meta39881){
return (new cljs.core.async.t_cljs$core$async39880(f,ch,meta39881));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async39880(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39884 = (function (p,ch,meta39885){
this.p = p;
this.ch = ch;
this.meta39885 = meta39885;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39886,meta39885__$1){
var self__ = this;
var _39886__$1 = this;
return (new cljs.core.async.t_cljs$core$async39884(self__.p,self__.ch,meta39885__$1));
}));

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39886){
var self__ = this;
var _39886__$1 = this;
return self__.meta39885;
}));

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39884.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null, val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async39884.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta39885","meta39885",-297752707,null)], null);
}));

(cljs.core.async.t_cljs$core$async39884.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39884.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39884");

(cljs.core.async.t_cljs$core$async39884.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39884");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39884.
 */
cljs.core.async.__GT_t_cljs$core$async39884 = (function cljs$core$async$__GT_t_cljs$core$async39884(p,ch,meta39885){
return (new cljs.core.async.t_cljs$core$async39884(p,ch,meta39885));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async39884(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__39895 = arguments.length;
switch (G__39895) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__38027__auto___41396 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_39916){
var state_val_39917 = (state_39916[(1)]);
if((state_val_39917 === (7))){
var inst_39912 = (state_39916[(2)]);
var state_39916__$1 = state_39916;
var statearr_39918_41397 = state_39916__$1;
(statearr_39918_41397[(2)] = inst_39912);

(statearr_39918_41397[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (1))){
var state_39916__$1 = state_39916;
var statearr_39919_41398 = state_39916__$1;
(statearr_39919_41398[(2)] = null);

(statearr_39919_41398[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (4))){
var inst_39898 = (state_39916[(7)]);
var inst_39898__$1 = (state_39916[(2)]);
var inst_39899 = (inst_39898__$1 == null);
var state_39916__$1 = (function (){var statearr_39920 = state_39916;
(statearr_39920[(7)] = inst_39898__$1);

return statearr_39920;
})();
if(cljs.core.truth_(inst_39899)){
var statearr_39921_41401 = state_39916__$1;
(statearr_39921_41401[(1)] = (5));

} else {
var statearr_39922_41402 = state_39916__$1;
(statearr_39922_41402[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (6))){
var inst_39898 = (state_39916[(7)]);
var inst_39903 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_39898) : p.call(null, inst_39898));
var state_39916__$1 = state_39916;
if(cljs.core.truth_(inst_39903)){
var statearr_39937_41406 = state_39916__$1;
(statearr_39937_41406[(1)] = (8));

} else {
var statearr_39938_41407 = state_39916__$1;
(statearr_39938_41407[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (3))){
var inst_39914 = (state_39916[(2)]);
var state_39916__$1 = state_39916;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39916__$1,inst_39914);
} else {
if((state_val_39917 === (2))){
var state_39916__$1 = state_39916;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39916__$1,(4),ch);
} else {
if((state_val_39917 === (11))){
var inst_39906 = (state_39916[(2)]);
var state_39916__$1 = state_39916;
var statearr_39945_41411 = state_39916__$1;
(statearr_39945_41411[(2)] = inst_39906);

(statearr_39945_41411[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (9))){
var state_39916__$1 = state_39916;
var statearr_39946_41412 = state_39916__$1;
(statearr_39946_41412[(2)] = null);

(statearr_39946_41412[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (5))){
var inst_39901 = cljs.core.async.close_BANG_(out);
var state_39916__$1 = state_39916;
var statearr_39961_41413 = state_39916__$1;
(statearr_39961_41413[(2)] = inst_39901);

(statearr_39961_41413[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (10))){
var inst_39909 = (state_39916[(2)]);
var state_39916__$1 = (function (){var statearr_39962 = state_39916;
(statearr_39962[(8)] = inst_39909);

return statearr_39962;
})();
var statearr_39969_41414 = state_39916__$1;
(statearr_39969_41414[(2)] = null);

(statearr_39969_41414[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39917 === (8))){
var inst_39898 = (state_39916[(7)]);
var state_39916__$1 = state_39916;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39916__$1,(11),out,inst_39898);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_39970 = [null,null,null,null,null,null,null,null,null];
(statearr_39970[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_39970[(1)] = (1));

return statearr_39970;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_39916){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_39916);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e39971){var ex__37784__auto__ = e39971;
var statearr_39974_41415 = state_39916;
(statearr_39974_41415[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_39916[(4)]))){
var statearr_39975_41420 = state_39916;
(statearr_39975_41420[(1)] = cljs.core.first((state_39916[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41421 = state_39916;
state_39916 = G__41421;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_39916){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_39916);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_39977 = f__38028__auto__();
(statearr_39977[(6)] = c__38027__auto___41396);

return statearr_39977;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__39979 = arguments.length;
switch (G__39979) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__38027__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_40044){
var state_val_40045 = (state_40044[(1)]);
if((state_val_40045 === (7))){
var inst_40040 = (state_40044[(2)]);
var state_40044__$1 = state_40044;
var statearr_40046_41423 = state_40044__$1;
(statearr_40046_41423[(2)] = inst_40040);

(statearr_40046_41423[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (20))){
var inst_40010 = (state_40044[(7)]);
var inst_40021 = (state_40044[(2)]);
var inst_40022 = cljs.core.next(inst_40010);
var inst_39996 = inst_40022;
var inst_39997 = null;
var inst_39998 = (0);
var inst_39999 = (0);
var state_40044__$1 = (function (){var statearr_40047 = state_40044;
(statearr_40047[(8)] = inst_39997);

(statearr_40047[(9)] = inst_40021);

(statearr_40047[(10)] = inst_39999);

(statearr_40047[(11)] = inst_39998);

(statearr_40047[(12)] = inst_39996);

return statearr_40047;
})();
var statearr_40048_41424 = state_40044__$1;
(statearr_40048_41424[(2)] = null);

(statearr_40048_41424[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (1))){
var state_40044__$1 = state_40044;
var statearr_40049_41425 = state_40044__$1;
(statearr_40049_41425[(2)] = null);

(statearr_40049_41425[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (4))){
var inst_39985 = (state_40044[(13)]);
var inst_39985__$1 = (state_40044[(2)]);
var inst_39986 = (inst_39985__$1 == null);
var state_40044__$1 = (function (){var statearr_40050 = state_40044;
(statearr_40050[(13)] = inst_39985__$1);

return statearr_40050;
})();
if(cljs.core.truth_(inst_39986)){
var statearr_40051_41427 = state_40044__$1;
(statearr_40051_41427[(1)] = (5));

} else {
var statearr_40052_41428 = state_40044__$1;
(statearr_40052_41428[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (15))){
var state_40044__$1 = state_40044;
var statearr_40056_41429 = state_40044__$1;
(statearr_40056_41429[(2)] = null);

(statearr_40056_41429[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (21))){
var state_40044__$1 = state_40044;
var statearr_40057_41431 = state_40044__$1;
(statearr_40057_41431[(2)] = null);

(statearr_40057_41431[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (13))){
var inst_39997 = (state_40044[(8)]);
var inst_39999 = (state_40044[(10)]);
var inst_39998 = (state_40044[(11)]);
var inst_39996 = (state_40044[(12)]);
var inst_40006 = (state_40044[(2)]);
var inst_40007 = (inst_39999 + (1));
var tmp40053 = inst_39997;
var tmp40054 = inst_39998;
var tmp40055 = inst_39996;
var inst_39996__$1 = tmp40055;
var inst_39997__$1 = tmp40053;
var inst_39998__$1 = tmp40054;
var inst_39999__$1 = inst_40007;
var state_40044__$1 = (function (){var statearr_40058 = state_40044;
(statearr_40058[(8)] = inst_39997__$1);

(statearr_40058[(10)] = inst_39999__$1);

(statearr_40058[(11)] = inst_39998__$1);

(statearr_40058[(14)] = inst_40006);

(statearr_40058[(12)] = inst_39996__$1);

return statearr_40058;
})();
var statearr_40059_41434 = state_40044__$1;
(statearr_40059_41434[(2)] = null);

(statearr_40059_41434[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (22))){
var state_40044__$1 = state_40044;
var statearr_40065_41436 = state_40044__$1;
(statearr_40065_41436[(2)] = null);

(statearr_40065_41436[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (6))){
var inst_39985 = (state_40044[(13)]);
var inst_39994 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_39985) : f.call(null, inst_39985));
var inst_39995 = cljs.core.seq(inst_39994);
var inst_39996 = inst_39995;
var inst_39997 = null;
var inst_39998 = (0);
var inst_39999 = (0);
var state_40044__$1 = (function (){var statearr_40072 = state_40044;
(statearr_40072[(8)] = inst_39997);

(statearr_40072[(10)] = inst_39999);

(statearr_40072[(11)] = inst_39998);

(statearr_40072[(12)] = inst_39996);

return statearr_40072;
})();
var statearr_40073_41437 = state_40044__$1;
(statearr_40073_41437[(2)] = null);

(statearr_40073_41437[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (17))){
var inst_40010 = (state_40044[(7)]);
var inst_40014 = cljs.core.chunk_first(inst_40010);
var inst_40015 = cljs.core.chunk_rest(inst_40010);
var inst_40016 = cljs.core.count(inst_40014);
var inst_39996 = inst_40015;
var inst_39997 = inst_40014;
var inst_39998 = inst_40016;
var inst_39999 = (0);
var state_40044__$1 = (function (){var statearr_40074 = state_40044;
(statearr_40074[(8)] = inst_39997);

(statearr_40074[(10)] = inst_39999);

(statearr_40074[(11)] = inst_39998);

(statearr_40074[(12)] = inst_39996);

return statearr_40074;
})();
var statearr_40075_41442 = state_40044__$1;
(statearr_40075_41442[(2)] = null);

(statearr_40075_41442[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (3))){
var inst_40042 = (state_40044[(2)]);
var state_40044__$1 = state_40044;
return cljs.core.async.impl.ioc_helpers.return_chan(state_40044__$1,inst_40042);
} else {
if((state_val_40045 === (12))){
var inst_40030 = (state_40044[(2)]);
var state_40044__$1 = state_40044;
var statearr_40076_41443 = state_40044__$1;
(statearr_40076_41443[(2)] = inst_40030);

(statearr_40076_41443[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (2))){
var state_40044__$1 = state_40044;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40044__$1,(4),in$);
} else {
if((state_val_40045 === (23))){
var inst_40038 = (state_40044[(2)]);
var state_40044__$1 = state_40044;
var statearr_40077_41450 = state_40044__$1;
(statearr_40077_41450[(2)] = inst_40038);

(statearr_40077_41450[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (19))){
var inst_40025 = (state_40044[(2)]);
var state_40044__$1 = state_40044;
var statearr_40078_41451 = state_40044__$1;
(statearr_40078_41451[(2)] = inst_40025);

(statearr_40078_41451[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (11))){
var inst_40010 = (state_40044[(7)]);
var inst_39996 = (state_40044[(12)]);
var inst_40010__$1 = cljs.core.seq(inst_39996);
var state_40044__$1 = (function (){var statearr_40079 = state_40044;
(statearr_40079[(7)] = inst_40010__$1);

return statearr_40079;
})();
if(inst_40010__$1){
var statearr_40080_41459 = state_40044__$1;
(statearr_40080_41459[(1)] = (14));

} else {
var statearr_40081_41460 = state_40044__$1;
(statearr_40081_41460[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (9))){
var inst_40032 = (state_40044[(2)]);
var inst_40033 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_40044__$1 = (function (){var statearr_40082 = state_40044;
(statearr_40082[(15)] = inst_40032);

return statearr_40082;
})();
if(cljs.core.truth_(inst_40033)){
var statearr_40083_41465 = state_40044__$1;
(statearr_40083_41465[(1)] = (21));

} else {
var statearr_40084_41466 = state_40044__$1;
(statearr_40084_41466[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (5))){
var inst_39988 = cljs.core.async.close_BANG_(out);
var state_40044__$1 = state_40044;
var statearr_40085_41470 = state_40044__$1;
(statearr_40085_41470[(2)] = inst_39988);

(statearr_40085_41470[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (14))){
var inst_40010 = (state_40044[(7)]);
var inst_40012 = cljs.core.chunked_seq_QMARK_(inst_40010);
var state_40044__$1 = state_40044;
if(inst_40012){
var statearr_40086_41471 = state_40044__$1;
(statearr_40086_41471[(1)] = (17));

} else {
var statearr_40087_41472 = state_40044__$1;
(statearr_40087_41472[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (16))){
var inst_40028 = (state_40044[(2)]);
var state_40044__$1 = state_40044;
var statearr_40088_41473 = state_40044__$1;
(statearr_40088_41473[(2)] = inst_40028);

(statearr_40088_41473[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40045 === (10))){
var inst_39997 = (state_40044[(8)]);
var inst_39999 = (state_40044[(10)]);
var inst_40004 = cljs.core._nth(inst_39997,inst_39999);
var state_40044__$1 = state_40044;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40044__$1,(13),out,inst_40004);
} else {
if((state_val_40045 === (18))){
var inst_40010 = (state_40044[(7)]);
var inst_40019 = cljs.core.first(inst_40010);
var state_40044__$1 = state_40044;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40044__$1,(20),out,inst_40019);
} else {
if((state_val_40045 === (8))){
var inst_39999 = (state_40044[(10)]);
var inst_39998 = (state_40044[(11)]);
var inst_40001 = (inst_39999 < inst_39998);
var inst_40002 = inst_40001;
var state_40044__$1 = state_40044;
if(cljs.core.truth_(inst_40002)){
var statearr_40089_41478 = state_40044__$1;
(statearr_40089_41478[(1)] = (10));

} else {
var statearr_40090_41479 = state_40044__$1;
(statearr_40090_41479[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__37781__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__37781__auto____0 = (function (){
var statearr_40091 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_40091[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__37781__auto__);

(statearr_40091[(1)] = (1));

return statearr_40091;
});
var cljs$core$async$mapcat_STAR__$_state_machine__37781__auto____1 = (function (state_40044){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_40044);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e40092){var ex__37784__auto__ = e40092;
var statearr_40093_41489 = state_40044;
(statearr_40093_41489[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_40044[(4)]))){
var statearr_40094_41490 = state_40044;
(statearr_40094_41490[(1)] = cljs.core.first((state_40044[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41499 = state_40044;
state_40044 = G__41499;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__37781__auto__ = function(state_40044){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__37781__auto____1.call(this,state_40044);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__37781__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__37781__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_40096 = f__38028__auto__();
(statearr_40096[(6)] = c__38027__auto__);

return statearr_40096;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));

return c__38027__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__40099 = arguments.length;
switch (G__40099) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__40105 = arguments.length;
switch (G__40105) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__40109 = arguments.length;
switch (G__40109) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__38027__auto___41512 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_40133){
var state_val_40134 = (state_40133[(1)]);
if((state_val_40134 === (7))){
var inst_40128 = (state_40133[(2)]);
var state_40133__$1 = state_40133;
var statearr_40135_41513 = state_40133__$1;
(statearr_40135_41513[(2)] = inst_40128);

(statearr_40135_41513[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40134 === (1))){
var inst_40110 = null;
var state_40133__$1 = (function (){var statearr_40136 = state_40133;
(statearr_40136[(7)] = inst_40110);

return statearr_40136;
})();
var statearr_40137_41514 = state_40133__$1;
(statearr_40137_41514[(2)] = null);

(statearr_40137_41514[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40134 === (4))){
var inst_40113 = (state_40133[(8)]);
var inst_40113__$1 = (state_40133[(2)]);
var inst_40114 = (inst_40113__$1 == null);
var inst_40115 = cljs.core.not(inst_40114);
var state_40133__$1 = (function (){var statearr_40138 = state_40133;
(statearr_40138[(8)] = inst_40113__$1);

return statearr_40138;
})();
if(inst_40115){
var statearr_40139_41515 = state_40133__$1;
(statearr_40139_41515[(1)] = (5));

} else {
var statearr_40140_41516 = state_40133__$1;
(statearr_40140_41516[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40134 === (6))){
var state_40133__$1 = state_40133;
var statearr_40141_41517 = state_40133__$1;
(statearr_40141_41517[(2)] = null);

(statearr_40141_41517[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40134 === (3))){
var inst_40130 = (state_40133[(2)]);
var inst_40131 = cljs.core.async.close_BANG_(out);
var state_40133__$1 = (function (){var statearr_40142 = state_40133;
(statearr_40142[(9)] = inst_40130);

return statearr_40142;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_40133__$1,inst_40131);
} else {
if((state_val_40134 === (2))){
var state_40133__$1 = state_40133;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40133__$1,(4),ch);
} else {
if((state_val_40134 === (11))){
var inst_40113 = (state_40133[(8)]);
var inst_40122 = (state_40133[(2)]);
var inst_40110 = inst_40113;
var state_40133__$1 = (function (){var statearr_40143 = state_40133;
(statearr_40143[(10)] = inst_40122);

(statearr_40143[(7)] = inst_40110);

return statearr_40143;
})();
var statearr_40147_41524 = state_40133__$1;
(statearr_40147_41524[(2)] = null);

(statearr_40147_41524[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40134 === (9))){
var inst_40113 = (state_40133[(8)]);
var state_40133__$1 = state_40133;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40133__$1,(11),out,inst_40113);
} else {
if((state_val_40134 === (5))){
var inst_40113 = (state_40133[(8)]);
var inst_40110 = (state_40133[(7)]);
var inst_40117 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_40113,inst_40110);
var state_40133__$1 = state_40133;
if(inst_40117){
var statearr_40149_41528 = state_40133__$1;
(statearr_40149_41528[(1)] = (8));

} else {
var statearr_40150_41529 = state_40133__$1;
(statearr_40150_41529[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40134 === (10))){
var inst_40125 = (state_40133[(2)]);
var state_40133__$1 = state_40133;
var statearr_40151_41531 = state_40133__$1;
(statearr_40151_41531[(2)] = inst_40125);

(statearr_40151_41531[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40134 === (8))){
var inst_40110 = (state_40133[(7)]);
var tmp40148 = inst_40110;
var inst_40110__$1 = tmp40148;
var state_40133__$1 = (function (){var statearr_40152 = state_40133;
(statearr_40152[(7)] = inst_40110__$1);

return statearr_40152;
})();
var statearr_40153_41533 = state_40133__$1;
(statearr_40153_41533[(2)] = null);

(statearr_40153_41533[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_40157 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_40157[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_40157[(1)] = (1));

return statearr_40157;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_40133){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_40133);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e40158){var ex__37784__auto__ = e40158;
var statearr_40163_41534 = state_40133;
(statearr_40163_41534[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_40133[(4)]))){
var statearr_40167_41535 = state_40133;
(statearr_40167_41535[(1)] = cljs.core.first((state_40133[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41537 = state_40133;
state_40133 = G__41537;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_40133){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_40133);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_40171 = f__38028__auto__();
(statearr_40171[(6)] = c__38027__auto___41512);

return statearr_40171;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__40173 = arguments.length;
switch (G__40173) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__38027__auto___41546 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_40231){
var state_val_40232 = (state_40231[(1)]);
if((state_val_40232 === (7))){
var inst_40220 = (state_40231[(2)]);
var state_40231__$1 = state_40231;
var statearr_40236_41549 = state_40231__$1;
(statearr_40236_41549[(2)] = inst_40220);

(statearr_40236_41549[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (1))){
var inst_40174 = (new Array(n));
var inst_40175 = inst_40174;
var inst_40176 = (0);
var state_40231__$1 = (function (){var statearr_40237 = state_40231;
(statearr_40237[(7)] = inst_40175);

(statearr_40237[(8)] = inst_40176);

return statearr_40237;
})();
var statearr_40242_41551 = state_40231__$1;
(statearr_40242_41551[(2)] = null);

(statearr_40242_41551[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (4))){
var inst_40179 = (state_40231[(9)]);
var inst_40179__$1 = (state_40231[(2)]);
var inst_40180 = (inst_40179__$1 == null);
var inst_40181 = cljs.core.not(inst_40180);
var state_40231__$1 = (function (){var statearr_40245 = state_40231;
(statearr_40245[(9)] = inst_40179__$1);

return statearr_40245;
})();
if(inst_40181){
var statearr_40246_41555 = state_40231__$1;
(statearr_40246_41555[(1)] = (5));

} else {
var statearr_40247_41556 = state_40231__$1;
(statearr_40247_41556[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (15))){
var inst_40214 = (state_40231[(2)]);
var state_40231__$1 = state_40231;
var statearr_40248_41559 = state_40231__$1;
(statearr_40248_41559[(2)] = inst_40214);

(statearr_40248_41559[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (13))){
var state_40231__$1 = state_40231;
var statearr_40249_41560 = state_40231__$1;
(statearr_40249_41560[(2)] = null);

(statearr_40249_41560[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (6))){
var inst_40176 = (state_40231[(8)]);
var inst_40207 = (inst_40176 > (0));
var state_40231__$1 = state_40231;
if(cljs.core.truth_(inst_40207)){
var statearr_40250_41562 = state_40231__$1;
(statearr_40250_41562[(1)] = (12));

} else {
var statearr_40251_41564 = state_40231__$1;
(statearr_40251_41564[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (3))){
var inst_40226 = (state_40231[(2)]);
var state_40231__$1 = state_40231;
return cljs.core.async.impl.ioc_helpers.return_chan(state_40231__$1,inst_40226);
} else {
if((state_val_40232 === (12))){
var inst_40175 = (state_40231[(7)]);
var inst_40212 = cljs.core.vec(inst_40175);
var state_40231__$1 = state_40231;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40231__$1,(15),out,inst_40212);
} else {
if((state_val_40232 === (2))){
var state_40231__$1 = state_40231;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40231__$1,(4),ch);
} else {
if((state_val_40232 === (11))){
var inst_40201 = (state_40231[(2)]);
var inst_40202 = (new Array(n));
var inst_40175 = inst_40202;
var inst_40176 = (0);
var state_40231__$1 = (function (){var statearr_40252 = state_40231;
(statearr_40252[(7)] = inst_40175);

(statearr_40252[(10)] = inst_40201);

(statearr_40252[(8)] = inst_40176);

return statearr_40252;
})();
var statearr_40253_41567 = state_40231__$1;
(statearr_40253_41567[(2)] = null);

(statearr_40253_41567[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (9))){
var inst_40175 = (state_40231[(7)]);
var inst_40199 = cljs.core.vec(inst_40175);
var state_40231__$1 = state_40231;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40231__$1,(11),out,inst_40199);
} else {
if((state_val_40232 === (5))){
var inst_40175 = (state_40231[(7)]);
var inst_40176 = (state_40231[(8)]);
var inst_40184 = (state_40231[(11)]);
var inst_40179 = (state_40231[(9)]);
var inst_40183 = (inst_40175[inst_40176] = inst_40179);
var inst_40184__$1 = (inst_40176 + (1));
var inst_40192 = (inst_40184__$1 < n);
var state_40231__$1 = (function (){var statearr_40267 = state_40231;
(statearr_40267[(12)] = inst_40183);

(statearr_40267[(11)] = inst_40184__$1);

return statearr_40267;
})();
if(cljs.core.truth_(inst_40192)){
var statearr_40268_41572 = state_40231__$1;
(statearr_40268_41572[(1)] = (8));

} else {
var statearr_40269_41573 = state_40231__$1;
(statearr_40269_41573[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (14))){
var inst_40217 = (state_40231[(2)]);
var inst_40218 = cljs.core.async.close_BANG_(out);
var state_40231__$1 = (function (){var statearr_40272 = state_40231;
(statearr_40272[(13)] = inst_40217);

return statearr_40272;
})();
var statearr_40274_41574 = state_40231__$1;
(statearr_40274_41574[(2)] = inst_40218);

(statearr_40274_41574[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (10))){
var inst_40205 = (state_40231[(2)]);
var state_40231__$1 = state_40231;
var statearr_40275_41575 = state_40231__$1;
(statearr_40275_41575[(2)] = inst_40205);

(statearr_40275_41575[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40232 === (8))){
var inst_40175 = (state_40231[(7)]);
var inst_40184 = (state_40231[(11)]);
var tmp40270 = inst_40175;
var inst_40175__$1 = tmp40270;
var inst_40176 = inst_40184;
var state_40231__$1 = (function (){var statearr_40276 = state_40231;
(statearr_40276[(7)] = inst_40175__$1);

(statearr_40276[(8)] = inst_40176);

return statearr_40276;
})();
var statearr_40277_41580 = state_40231__$1;
(statearr_40277_41580[(2)] = null);

(statearr_40277_41580[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_40278 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_40278[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_40278[(1)] = (1));

return statearr_40278;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_40231){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_40231);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e40279){var ex__37784__auto__ = e40279;
var statearr_40280_41581 = state_40231;
(statearr_40280_41581[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_40231[(4)]))){
var statearr_40283_41582 = state_40231;
(statearr_40283_41582[(1)] = cljs.core.first((state_40231[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41583 = state_40231;
state_40231 = G__41583;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_40231){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_40231);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_40285 = f__38028__auto__();
(statearr_40285[(6)] = c__38027__auto___41546);

return statearr_40285;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__40297 = arguments.length;
switch (G__40297) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__38027__auto___41589 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38028__auto__ = (function (){var switch__37780__auto__ = (function (state_40346){
var state_val_40347 = (state_40346[(1)]);
if((state_val_40347 === (7))){
var inst_40342 = (state_40346[(2)]);
var state_40346__$1 = state_40346;
var statearr_40356_41591 = state_40346__$1;
(statearr_40356_41591[(2)] = inst_40342);

(statearr_40356_41591[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (1))){
var inst_40300 = [];
var inst_40301 = inst_40300;
var inst_40302 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_40346__$1 = (function (){var statearr_40366 = state_40346;
(statearr_40366[(7)] = inst_40302);

(statearr_40366[(8)] = inst_40301);

return statearr_40366;
})();
var statearr_40367_41592 = state_40346__$1;
(statearr_40367_41592[(2)] = null);

(statearr_40367_41592[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (4))){
var inst_40305 = (state_40346[(9)]);
var inst_40305__$1 = (state_40346[(2)]);
var inst_40306 = (inst_40305__$1 == null);
var inst_40307 = cljs.core.not(inst_40306);
var state_40346__$1 = (function (){var statearr_40379 = state_40346;
(statearr_40379[(9)] = inst_40305__$1);

return statearr_40379;
})();
if(inst_40307){
var statearr_40380_41593 = state_40346__$1;
(statearr_40380_41593[(1)] = (5));

} else {
var statearr_40381_41595 = state_40346__$1;
(statearr_40381_41595[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (15))){
var inst_40301 = (state_40346[(8)]);
var inst_40334 = cljs.core.vec(inst_40301);
var state_40346__$1 = state_40346;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40346__$1,(18),out,inst_40334);
} else {
if((state_val_40347 === (13))){
var inst_40329 = (state_40346[(2)]);
var state_40346__$1 = state_40346;
var statearr_40383_41597 = state_40346__$1;
(statearr_40383_41597[(2)] = inst_40329);

(statearr_40383_41597[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (6))){
var inst_40301 = (state_40346[(8)]);
var inst_40331 = inst_40301.length;
var inst_40332 = (inst_40331 > (0));
var state_40346__$1 = state_40346;
if(cljs.core.truth_(inst_40332)){
var statearr_40391_41599 = state_40346__$1;
(statearr_40391_41599[(1)] = (15));

} else {
var statearr_40392_41600 = state_40346__$1;
(statearr_40392_41600[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (17))){
var inst_40339 = (state_40346[(2)]);
var inst_40340 = cljs.core.async.close_BANG_(out);
var state_40346__$1 = (function (){var statearr_40394 = state_40346;
(statearr_40394[(10)] = inst_40339);

return statearr_40394;
})();
var statearr_40395_41603 = state_40346__$1;
(statearr_40395_41603[(2)] = inst_40340);

(statearr_40395_41603[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (3))){
var inst_40344 = (state_40346[(2)]);
var state_40346__$1 = state_40346;
return cljs.core.async.impl.ioc_helpers.return_chan(state_40346__$1,inst_40344);
} else {
if((state_val_40347 === (12))){
var inst_40301 = (state_40346[(8)]);
var inst_40322 = cljs.core.vec(inst_40301);
var state_40346__$1 = state_40346;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40346__$1,(14),out,inst_40322);
} else {
if((state_val_40347 === (2))){
var state_40346__$1 = state_40346;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40346__$1,(4),ch);
} else {
if((state_val_40347 === (11))){
var inst_40305 = (state_40346[(9)]);
var inst_40309 = (state_40346[(11)]);
var inst_40301 = (state_40346[(8)]);
var inst_40318 = inst_40301.push(inst_40305);
var tmp40400 = inst_40301;
var inst_40301__$1 = tmp40400;
var inst_40302 = inst_40309;
var state_40346__$1 = (function (){var statearr_40409 = state_40346;
(statearr_40409[(12)] = inst_40318);

(statearr_40409[(7)] = inst_40302);

(statearr_40409[(8)] = inst_40301__$1);

return statearr_40409;
})();
var statearr_40410_41617 = state_40346__$1;
(statearr_40410_41617[(2)] = null);

(statearr_40410_41617[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (9))){
var inst_40302 = (state_40346[(7)]);
var inst_40314 = cljs.core.keyword_identical_QMARK_(inst_40302,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_40346__$1 = state_40346;
var statearr_40412_41623 = state_40346__$1;
(statearr_40412_41623[(2)] = inst_40314);

(statearr_40412_41623[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (5))){
var inst_40311 = (state_40346[(13)]);
var inst_40305 = (state_40346[(9)]);
var inst_40309 = (state_40346[(11)]);
var inst_40302 = (state_40346[(7)]);
var inst_40309__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_40305) : f.call(null, inst_40305));
var inst_40311__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_40309__$1,inst_40302);
var state_40346__$1 = (function (){var statearr_40415 = state_40346;
(statearr_40415[(13)] = inst_40311__$1);

(statearr_40415[(11)] = inst_40309__$1);

return statearr_40415;
})();
if(inst_40311__$1){
var statearr_40418_41647 = state_40346__$1;
(statearr_40418_41647[(1)] = (8));

} else {
var statearr_40419_41649 = state_40346__$1;
(statearr_40419_41649[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (14))){
var inst_40305 = (state_40346[(9)]);
var inst_40309 = (state_40346[(11)]);
var inst_40324 = (state_40346[(2)]);
var inst_40325 = [];
var inst_40326 = inst_40325.push(inst_40305);
var inst_40301 = inst_40325;
var inst_40302 = inst_40309;
var state_40346__$1 = (function (){var statearr_40421 = state_40346;
(statearr_40421[(7)] = inst_40302);

(statearr_40421[(14)] = inst_40326);

(statearr_40421[(15)] = inst_40324);

(statearr_40421[(8)] = inst_40301);

return statearr_40421;
})();
var statearr_40423_41657 = state_40346__$1;
(statearr_40423_41657[(2)] = null);

(statearr_40423_41657[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (16))){
var state_40346__$1 = state_40346;
var statearr_40424_41660 = state_40346__$1;
(statearr_40424_41660[(2)] = null);

(statearr_40424_41660[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (10))){
var inst_40316 = (state_40346[(2)]);
var state_40346__$1 = state_40346;
if(cljs.core.truth_(inst_40316)){
var statearr_40425_41662 = state_40346__$1;
(statearr_40425_41662[(1)] = (11));

} else {
var statearr_40426_41664 = state_40346__$1;
(statearr_40426_41664[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (18))){
var inst_40336 = (state_40346[(2)]);
var state_40346__$1 = state_40346;
var statearr_40431_41665 = state_40346__$1;
(statearr_40431_41665[(2)] = inst_40336);

(statearr_40431_41665[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40347 === (8))){
var inst_40311 = (state_40346[(13)]);
var state_40346__$1 = state_40346;
var statearr_40432_41666 = state_40346__$1;
(statearr_40432_41666[(2)] = inst_40311);

(statearr_40432_41666[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__37781__auto__ = null;
var cljs$core$async$state_machine__37781__auto____0 = (function (){
var statearr_40440 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_40440[(0)] = cljs$core$async$state_machine__37781__auto__);

(statearr_40440[(1)] = (1));

return statearr_40440;
});
var cljs$core$async$state_machine__37781__auto____1 = (function (state_40346){
while(true){
var ret_value__37782__auto__ = (function (){try{while(true){
var result__37783__auto__ = switch__37780__auto__(state_40346);
if(cljs.core.keyword_identical_QMARK_(result__37783__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37783__auto__;
}
break;
}
}catch (e40444){var ex__37784__auto__ = e40444;
var statearr_40445_41669 = state_40346;
(statearr_40445_41669[(2)] = ex__37784__auto__);


if(cljs.core.seq((state_40346[(4)]))){
var statearr_40450_41671 = state_40346;
(statearr_40450_41671[(1)] = cljs.core.first((state_40346[(4)])));

} else {
throw ex__37784__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37782__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41672 = state_40346;
state_40346 = G__41672;
continue;
} else {
return ret_value__37782__auto__;
}
break;
}
});
cljs$core$async$state_machine__37781__auto__ = function(state_40346){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37781__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37781__auto____1.call(this,state_40346);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37781__auto____0;
cljs$core$async$state_machine__37781__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37781__auto____1;
return cljs$core$async$state_machine__37781__auto__;
})()
})();
var state__38029__auto__ = (function (){var statearr_40457 = f__38028__auto__();
(statearr_40457[(6)] = c__38027__auto___41589);

return statearr_40457;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38029__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
