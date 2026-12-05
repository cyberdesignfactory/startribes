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
cljs.core.async.t_cljs$core$async38137 = (function (f,blockable,meta38138){
this.f = f;
this.blockable = blockable;
this.meta38138 = meta38138;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async38137.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_38139,meta38138__$1){
var self__ = this;
var _38139__$1 = this;
return (new cljs.core.async.t_cljs$core$async38137(self__.f,self__.blockable,meta38138__$1));
}));

(cljs.core.async.t_cljs$core$async38137.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_38139){
var self__ = this;
var _38139__$1 = this;
return self__.meta38138;
}));

(cljs.core.async.t_cljs$core$async38137.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38137.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async38137.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async38137.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async38137.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta38138","meta38138",-2133977150,null)], null);
}));

(cljs.core.async.t_cljs$core$async38137.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async38137.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async38137");

(cljs.core.async.t_cljs$core$async38137.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async38137");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async38137.
 */
cljs.core.async.__GT_t_cljs$core$async38137 = (function cljs$core$async$__GT_t_cljs$core$async38137(f,blockable,meta38138){
return (new cljs.core.async.t_cljs$core$async38137(f,blockable,meta38138));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__38128 = arguments.length;
switch (G__38128) {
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
return (new cljs.core.async.t_cljs$core$async38137(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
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
var G__38174 = arguments.length;
switch (G__38174) {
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
var G__38183 = arguments.length;
switch (G__38183) {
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
var G__38187 = arguments.length;
switch (G__38187) {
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
var val_40522 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_40522) : fn1.call(null, val_40522));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_40522) : fn1.call(null, val_40522));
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
var G__38195 = arguments.length;
switch (G__38195) {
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
var n__5593__auto___40524 = n;
var x_40525 = (0);
while(true){
if((x_40525 < n__5593__auto___40524)){
(a[x_40525] = x_40525);

var G__40526 = (x_40525 + (1));
x_40525 = G__40526;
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
cljs.core.async.t_cljs$core$async38223 = (function (flag,meta38224){
this.flag = flag;
this.meta38224 = meta38224;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async38223.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_38225,meta38224__$1){
var self__ = this;
var _38225__$1 = this;
return (new cljs.core.async.t_cljs$core$async38223(self__.flag,meta38224__$1));
}));

(cljs.core.async.t_cljs$core$async38223.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_38225){
var self__ = this;
var _38225__$1 = this;
return self__.meta38224;
}));

(cljs.core.async.t_cljs$core$async38223.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38223.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async38223.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async38223.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async38223.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta38224","meta38224",1904330815,null)], null);
}));

(cljs.core.async.t_cljs$core$async38223.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async38223.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async38223");

(cljs.core.async.t_cljs$core$async38223.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async38223");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async38223.
 */
cljs.core.async.__GT_t_cljs$core$async38223 = (function cljs$core$async$__GT_t_cljs$core$async38223(flag,meta38224){
return (new cljs.core.async.t_cljs$core$async38223(flag,meta38224));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async38223(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async38233 = (function (flag,cb,meta38234){
this.flag = flag;
this.cb = cb;
this.meta38234 = meta38234;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async38233.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_38235,meta38234__$1){
var self__ = this;
var _38235__$1 = this;
return (new cljs.core.async.t_cljs$core$async38233(self__.flag,self__.cb,meta38234__$1));
}));

(cljs.core.async.t_cljs$core$async38233.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_38235){
var self__ = this;
var _38235__$1 = this;
return self__.meta38234;
}));

(cljs.core.async.t_cljs$core$async38233.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async38233.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async38233.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async38233.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async38233.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta38234","meta38234",451361670,null)], null);
}));

(cljs.core.async.t_cljs$core$async38233.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async38233.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async38233");

(cljs.core.async.t_cljs$core$async38233.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async38233");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async38233.
 */
cljs.core.async.__GT_t_cljs$core$async38233 = (function cljs$core$async$__GT_t_cljs$core$async38233(flag,cb,meta38234){
return (new cljs.core.async.t_cljs$core$async38233(flag,cb,meta38234));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async38233(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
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
return (function (p1__38260_SHARP_){
var G__38270 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__38260_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__38270) : fret.call(null, G__38270));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__38261_SHARP_){
var G__38271 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__38261_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__38271) : fret.call(null, G__38271));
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
var G__40527 = (i + (1));
i = G__40527;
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
var len__5726__auto___40528 = arguments.length;
var i__5727__auto___40529 = (0);
while(true){
if((i__5727__auto___40529 < len__5726__auto___40528)){
args__5732__auto__.push((arguments[i__5727__auto___40529]));

var G__40530 = (i__5727__auto___40529 + (1));
i__5727__auto___40529 = G__40530;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__38298){
var map__38299 = p__38298;
var map__38299__$1 = cljs.core.__destructure_map(map__38299);
var opts = map__38299__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq38295){
var G__38296 = cljs.core.first(seq38295);
var seq38295__$1 = cljs.core.next(seq38295);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__38296,seq38295__$1);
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
var G__38303 = arguments.length;
switch (G__38303) {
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
var c__38026__auto___40532 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38436){
var state_val_38437 = (state_38436[(1)]);
if((state_val_38437 === (7))){
var inst_38416 = (state_38436[(2)]);
var state_38436__$1 = state_38436;
var statearr_38440_40533 = state_38436__$1;
(statearr_38440_40533[(2)] = inst_38416);

(statearr_38440_40533[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (1))){
var state_38436__$1 = state_38436;
var statearr_38442_40534 = state_38436__$1;
(statearr_38442_40534[(2)] = null);

(statearr_38442_40534[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (4))){
var inst_38332 = (state_38436[(7)]);
var inst_38332__$1 = (state_38436[(2)]);
var inst_38336 = (inst_38332__$1 == null);
var state_38436__$1 = (function (){var statearr_38443 = state_38436;
(statearr_38443[(7)] = inst_38332__$1);

return statearr_38443;
})();
if(cljs.core.truth_(inst_38336)){
var statearr_38444_40535 = state_38436__$1;
(statearr_38444_40535[(1)] = (5));

} else {
var statearr_38445_40536 = state_38436__$1;
(statearr_38445_40536[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (13))){
var state_38436__$1 = state_38436;
var statearr_38446_40537 = state_38436__$1;
(statearr_38446_40537[(2)] = null);

(statearr_38446_40537[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (6))){
var inst_38332 = (state_38436[(7)]);
var state_38436__$1 = state_38436;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38436__$1,(11),to,inst_38332);
} else {
if((state_val_38437 === (3))){
var inst_38419 = (state_38436[(2)]);
var state_38436__$1 = state_38436;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38436__$1,inst_38419);
} else {
if((state_val_38437 === (12))){
var state_38436__$1 = state_38436;
var statearr_38448_40538 = state_38436__$1;
(statearr_38448_40538[(2)] = null);

(statearr_38448_40538[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (2))){
var state_38436__$1 = state_38436;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38436__$1,(4),from);
} else {
if((state_val_38437 === (11))){
var inst_38404 = (state_38436[(2)]);
var state_38436__$1 = state_38436;
if(cljs.core.truth_(inst_38404)){
var statearr_38449_40539 = state_38436__$1;
(statearr_38449_40539[(1)] = (12));

} else {
var statearr_38451_40540 = state_38436__$1;
(statearr_38451_40540[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (9))){
var state_38436__$1 = state_38436;
var statearr_38452_40541 = state_38436__$1;
(statearr_38452_40541[(2)] = null);

(statearr_38452_40541[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (5))){
var state_38436__$1 = state_38436;
if(cljs.core.truth_(close_QMARK_)){
var statearr_38453_40542 = state_38436__$1;
(statearr_38453_40542[(1)] = (8));

} else {
var statearr_38454_40543 = state_38436__$1;
(statearr_38454_40543[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (14))){
var inst_38414 = (state_38436[(2)]);
var state_38436__$1 = state_38436;
var statearr_38456_40544 = state_38436__$1;
(statearr_38456_40544[(2)] = inst_38414);

(statearr_38456_40544[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (10))){
var inst_38385 = (state_38436[(2)]);
var state_38436__$1 = state_38436;
var statearr_38457_40545 = state_38436__$1;
(statearr_38457_40545[(2)] = inst_38385);

(statearr_38457_40545[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38437 === (8))){
var inst_38361 = cljs.core.async.close_BANG_(to);
var state_38436__$1 = state_38436;
var statearr_38459_40546 = state_38436__$1;
(statearr_38459_40546[(2)] = inst_38361);

(statearr_38459_40546[(1)] = (10));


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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_38460 = [null,null,null,null,null,null,null,null];
(statearr_38460[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_38460[(1)] = (1));

return statearr_38460;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_38436){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38436);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38461){var ex__37910__auto__ = e38461;
var statearr_38463_40547 = state_38436;
(statearr_38463_40547[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38436[(4)]))){
var statearr_38464_40548 = state_38436;
(statearr_38464_40548[(1)] = cljs.core.first((state_38436[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40549 = state_38436;
state_38436 = G__40549;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_38436){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_38436);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_38466 = f__38027__auto__();
(statearr_38466[(6)] = c__38026__auto___40532);

return statearr_38466;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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
var process__$1 = (function (p__38468){
var vec__38469 = p__38468;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38469,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38469,(1),null);
var job = vec__38469;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__38026__auto___40550 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38477){
var state_val_38478 = (state_38477[(1)]);
if((state_val_38478 === (1))){
var state_38477__$1 = state_38477;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38477__$1,(2),res,v);
} else {
if((state_val_38478 === (2))){
var inst_38474 = (state_38477[(2)]);
var inst_38475 = cljs.core.async.close_BANG_(res);
var state_38477__$1 = (function (){var statearr_38480 = state_38477;
(statearr_38480[(7)] = inst_38474);

return statearr_38480;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_38477__$1,inst_38475);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0 = (function (){
var statearr_38481 = [null,null,null,null,null,null,null,null];
(statearr_38481[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__);

(statearr_38481[(1)] = (1));

return statearr_38481;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1 = (function (state_38477){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38477);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38482){var ex__37910__auto__ = e38482;
var statearr_38483_40551 = state_38477;
(statearr_38483_40551[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38477[(4)]))){
var statearr_38484_40552 = state_38477;
(statearr_38484_40552[(1)] = cljs.core.first((state_38477[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40553 = state_38477;
state_38477 = G__40553;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = function(state_38477){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1.call(this,state_38477);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_38485 = f__38027__auto__();
(statearr_38485[(6)] = c__38026__auto___40550);

return statearr_38485;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__38486){
var vec__38487 = p__38486;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38487,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38487,(1),null);
var job = vec__38487;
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
var n__5593__auto___40554 = n;
var __40555 = (0);
while(true){
if((__40555 < n__5593__auto___40554)){
var G__38490_40556 = type;
var G__38490_40557__$1 = (((G__38490_40556 instanceof cljs.core.Keyword))?G__38490_40556.fqn:null);
switch (G__38490_40557__$1) {
case "compute":
var c__38026__auto___40559 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__40555,c__38026__auto___40559,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async){
return (function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = ((function (__40555,c__38026__auto___40559,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async){
return (function (state_38503){
var state_val_38504 = (state_38503[(1)]);
if((state_val_38504 === (1))){
var state_38503__$1 = state_38503;
var statearr_38505_40560 = state_38503__$1;
(statearr_38505_40560[(2)] = null);

(statearr_38505_40560[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38504 === (2))){
var state_38503__$1 = state_38503;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38503__$1,(4),jobs);
} else {
if((state_val_38504 === (3))){
var inst_38501 = (state_38503[(2)]);
var state_38503__$1 = state_38503;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38503__$1,inst_38501);
} else {
if((state_val_38504 === (4))){
var inst_38493 = (state_38503[(2)]);
var inst_38494 = process__$1(inst_38493);
var state_38503__$1 = state_38503;
if(cljs.core.truth_(inst_38494)){
var statearr_38506_40561 = state_38503__$1;
(statearr_38506_40561[(1)] = (5));

} else {
var statearr_38507_40562 = state_38503__$1;
(statearr_38507_40562[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38504 === (5))){
var state_38503__$1 = state_38503;
var statearr_38510_40563 = state_38503__$1;
(statearr_38510_40563[(2)] = null);

(statearr_38510_40563[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38504 === (6))){
var state_38503__$1 = state_38503;
var statearr_38511_40564 = state_38503__$1;
(statearr_38511_40564[(2)] = null);

(statearr_38511_40564[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38504 === (7))){
var inst_38499 = (state_38503[(2)]);
var state_38503__$1 = state_38503;
var statearr_38512_40565 = state_38503__$1;
(statearr_38512_40565[(2)] = inst_38499);

(statearr_38512_40565[(1)] = (3));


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
});})(__40555,c__38026__auto___40559,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async))
;
return ((function (__40555,switch__37906__auto__,c__38026__auto___40559,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0 = (function (){
var statearr_38513 = [null,null,null,null,null,null,null];
(statearr_38513[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__);

(statearr_38513[(1)] = (1));

return statearr_38513;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1 = (function (state_38503){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38503);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38514){var ex__37910__auto__ = e38514;
var statearr_38515_40566 = state_38503;
(statearr_38515_40566[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38503[(4)]))){
var statearr_38516_40567 = state_38503;
(statearr_38516_40567[(1)] = cljs.core.first((state_38503[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40568 = state_38503;
state_38503 = G__40568;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = function(state_38503){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1.call(this,state_38503);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__;
})()
;})(__40555,switch__37906__auto__,c__38026__auto___40559,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async))
})();
var state__38028__auto__ = (function (){var statearr_38518 = f__38027__auto__();
(statearr_38518[(6)] = c__38026__auto___40559);

return statearr_38518;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
});})(__40555,c__38026__auto___40559,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async))
);


break;
case "async":
var c__38026__auto___40569 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__40555,c__38026__auto___40569,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async){
return (function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = ((function (__40555,c__38026__auto___40569,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async){
return (function (state_38532){
var state_val_38533 = (state_38532[(1)]);
if((state_val_38533 === (1))){
var state_38532__$1 = state_38532;
var statearr_38535_40570 = state_38532__$1;
(statearr_38535_40570[(2)] = null);

(statearr_38535_40570[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38533 === (2))){
var state_38532__$1 = state_38532;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38532__$1,(4),jobs);
} else {
if((state_val_38533 === (3))){
var inst_38530 = (state_38532[(2)]);
var state_38532__$1 = state_38532;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38532__$1,inst_38530);
} else {
if((state_val_38533 === (4))){
var inst_38521 = (state_38532[(2)]);
var inst_38523 = async(inst_38521);
var state_38532__$1 = state_38532;
if(cljs.core.truth_(inst_38523)){
var statearr_38536_40571 = state_38532__$1;
(statearr_38536_40571[(1)] = (5));

} else {
var statearr_38537_40572 = state_38532__$1;
(statearr_38537_40572[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38533 === (5))){
var state_38532__$1 = state_38532;
var statearr_38539_40573 = state_38532__$1;
(statearr_38539_40573[(2)] = null);

(statearr_38539_40573[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38533 === (6))){
var state_38532__$1 = state_38532;
var statearr_38540_40574 = state_38532__$1;
(statearr_38540_40574[(2)] = null);

(statearr_38540_40574[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38533 === (7))){
var inst_38528 = (state_38532[(2)]);
var state_38532__$1 = state_38532;
var statearr_38541_40575 = state_38532__$1;
(statearr_38541_40575[(2)] = inst_38528);

(statearr_38541_40575[(1)] = (3));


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
});})(__40555,c__38026__auto___40569,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async))
;
return ((function (__40555,switch__37906__auto__,c__38026__auto___40569,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0 = (function (){
var statearr_38542 = [null,null,null,null,null,null,null];
(statearr_38542[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__);

(statearr_38542[(1)] = (1));

return statearr_38542;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1 = (function (state_38532){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38532);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38544){var ex__37910__auto__ = e38544;
var statearr_38545_40576 = state_38532;
(statearr_38545_40576[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38532[(4)]))){
var statearr_38546_40577 = state_38532;
(statearr_38546_40577[(1)] = cljs.core.first((state_38532[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40578 = state_38532;
state_38532 = G__40578;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = function(state_38532){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1.call(this,state_38532);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__;
})()
;})(__40555,switch__37906__auto__,c__38026__auto___40569,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async))
})();
var state__38028__auto__ = (function (){var statearr_38547 = f__38027__auto__();
(statearr_38547[(6)] = c__38026__auto___40569);

return statearr_38547;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
});})(__40555,c__38026__auto___40569,G__38490_40556,G__38490_40557__$1,n__5593__auto___40554,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38490_40557__$1)].join('')));

}

var G__40579 = (__40555 + (1));
__40555 = G__40579;
continue;
} else {
}
break;
}

var c__38026__auto___40580 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38570){
var state_val_38571 = (state_38570[(1)]);
if((state_val_38571 === (7))){
var inst_38566 = (state_38570[(2)]);
var state_38570__$1 = state_38570;
var statearr_38574_40581 = state_38570__$1;
(statearr_38574_40581[(2)] = inst_38566);

(statearr_38574_40581[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38571 === (1))){
var state_38570__$1 = state_38570;
var statearr_38575_40582 = state_38570__$1;
(statearr_38575_40582[(2)] = null);

(statearr_38575_40582[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38571 === (4))){
var inst_38550 = (state_38570[(7)]);
var inst_38550__$1 = (state_38570[(2)]);
var inst_38551 = (inst_38550__$1 == null);
var state_38570__$1 = (function (){var statearr_38577 = state_38570;
(statearr_38577[(7)] = inst_38550__$1);

return statearr_38577;
})();
if(cljs.core.truth_(inst_38551)){
var statearr_38578_40583 = state_38570__$1;
(statearr_38578_40583[(1)] = (5));

} else {
var statearr_38579_40584 = state_38570__$1;
(statearr_38579_40584[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38571 === (6))){
var inst_38550 = (state_38570[(7)]);
var inst_38555 = (state_38570[(8)]);
var inst_38555__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_38557 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_38558 = [inst_38550,inst_38555__$1];
var inst_38559 = (new cljs.core.PersistentVector(null,2,(5),inst_38557,inst_38558,null));
var state_38570__$1 = (function (){var statearr_38581 = state_38570;
(statearr_38581[(8)] = inst_38555__$1);

return statearr_38581;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38570__$1,(8),jobs,inst_38559);
} else {
if((state_val_38571 === (3))){
var inst_38568 = (state_38570[(2)]);
var state_38570__$1 = state_38570;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38570__$1,inst_38568);
} else {
if((state_val_38571 === (2))){
var state_38570__$1 = state_38570;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38570__$1,(4),from);
} else {
if((state_val_38571 === (9))){
var inst_38563 = (state_38570[(2)]);
var state_38570__$1 = (function (){var statearr_38583 = state_38570;
(statearr_38583[(9)] = inst_38563);

return statearr_38583;
})();
var statearr_38584_40585 = state_38570__$1;
(statearr_38584_40585[(2)] = null);

(statearr_38584_40585[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38571 === (5))){
var inst_38553 = cljs.core.async.close_BANG_(jobs);
var state_38570__$1 = state_38570;
var statearr_38586_40586 = state_38570__$1;
(statearr_38586_40586[(2)] = inst_38553);

(statearr_38586_40586[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38571 === (8))){
var inst_38555 = (state_38570[(8)]);
var inst_38561 = (state_38570[(2)]);
var state_38570__$1 = (function (){var statearr_38587 = state_38570;
(statearr_38587[(10)] = inst_38561);

return statearr_38587;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38570__$1,(9),results,inst_38555);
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
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0 = (function (){
var statearr_38589 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_38589[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__);

(statearr_38589[(1)] = (1));

return statearr_38589;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1 = (function (state_38570){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38570);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38590){var ex__37910__auto__ = e38590;
var statearr_38591_40587 = state_38570;
(statearr_38591_40587[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38570[(4)]))){
var statearr_38592_40588 = state_38570;
(statearr_38592_40588[(1)] = cljs.core.first((state_38570[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40589 = state_38570;
state_38570 = G__40589;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = function(state_38570){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1.call(this,state_38570);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_38593 = f__38027__auto__();
(statearr_38593[(6)] = c__38026__auto___40580);

return statearr_38593;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));


var c__38026__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38632){
var state_val_38633 = (state_38632[(1)]);
if((state_val_38633 === (7))){
var inst_38628 = (state_38632[(2)]);
var state_38632__$1 = state_38632;
var statearr_38634_40590 = state_38632__$1;
(statearr_38634_40590[(2)] = inst_38628);

(statearr_38634_40590[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (20))){
var state_38632__$1 = state_38632;
var statearr_38635_40591 = state_38632__$1;
(statearr_38635_40591[(2)] = null);

(statearr_38635_40591[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (1))){
var state_38632__$1 = state_38632;
var statearr_38636_40592 = state_38632__$1;
(statearr_38636_40592[(2)] = null);

(statearr_38636_40592[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (4))){
var inst_38596 = (state_38632[(7)]);
var inst_38596__$1 = (state_38632[(2)]);
var inst_38597 = (inst_38596__$1 == null);
var state_38632__$1 = (function (){var statearr_38638 = state_38632;
(statearr_38638[(7)] = inst_38596__$1);

return statearr_38638;
})();
if(cljs.core.truth_(inst_38597)){
var statearr_38639_40593 = state_38632__$1;
(statearr_38639_40593[(1)] = (5));

} else {
var statearr_38640_40594 = state_38632__$1;
(statearr_38640_40594[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (15))){
var inst_38609 = (state_38632[(8)]);
var state_38632__$1 = state_38632;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38632__$1,(18),to,inst_38609);
} else {
if((state_val_38633 === (21))){
var inst_38623 = (state_38632[(2)]);
var state_38632__$1 = state_38632;
var statearr_38642_40595 = state_38632__$1;
(statearr_38642_40595[(2)] = inst_38623);

(statearr_38642_40595[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (13))){
var inst_38625 = (state_38632[(2)]);
var state_38632__$1 = (function (){var statearr_38643 = state_38632;
(statearr_38643[(9)] = inst_38625);

return statearr_38643;
})();
var statearr_38644_40596 = state_38632__$1;
(statearr_38644_40596[(2)] = null);

(statearr_38644_40596[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (6))){
var inst_38596 = (state_38632[(7)]);
var state_38632__$1 = state_38632;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38632__$1,(11),inst_38596);
} else {
if((state_val_38633 === (17))){
var inst_38617 = (state_38632[(2)]);
var state_38632__$1 = state_38632;
if(cljs.core.truth_(inst_38617)){
var statearr_38646_40597 = state_38632__$1;
(statearr_38646_40597[(1)] = (19));

} else {
var statearr_38647_40598 = state_38632__$1;
(statearr_38647_40598[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (3))){
var inst_38630 = (state_38632[(2)]);
var state_38632__$1 = state_38632;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38632__$1,inst_38630);
} else {
if((state_val_38633 === (12))){
var inst_38606 = (state_38632[(10)]);
var state_38632__$1 = state_38632;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38632__$1,(14),inst_38606);
} else {
if((state_val_38633 === (2))){
var state_38632__$1 = state_38632;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38632__$1,(4),results);
} else {
if((state_val_38633 === (19))){
var state_38632__$1 = state_38632;
var statearr_38648_40599 = state_38632__$1;
(statearr_38648_40599[(2)] = null);

(statearr_38648_40599[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (11))){
var inst_38606 = (state_38632[(2)]);
var state_38632__$1 = (function (){var statearr_38649 = state_38632;
(statearr_38649[(10)] = inst_38606);

return statearr_38649;
})();
var statearr_38650_40600 = state_38632__$1;
(statearr_38650_40600[(2)] = null);

(statearr_38650_40600[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (9))){
var state_38632__$1 = state_38632;
var statearr_38652_40601 = state_38632__$1;
(statearr_38652_40601[(2)] = null);

(statearr_38652_40601[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (5))){
var state_38632__$1 = state_38632;
if(cljs.core.truth_(close_QMARK_)){
var statearr_38653_40602 = state_38632__$1;
(statearr_38653_40602[(1)] = (8));

} else {
var statearr_38654_40603 = state_38632__$1;
(statearr_38654_40603[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (14))){
var inst_38609 = (state_38632[(8)]);
var inst_38611 = (state_38632[(11)]);
var inst_38609__$1 = (state_38632[(2)]);
var inst_38610 = (inst_38609__$1 == null);
var inst_38611__$1 = cljs.core.not(inst_38610);
var state_38632__$1 = (function (){var statearr_38656 = state_38632;
(statearr_38656[(8)] = inst_38609__$1);

(statearr_38656[(11)] = inst_38611__$1);

return statearr_38656;
})();
if(inst_38611__$1){
var statearr_38657_40604 = state_38632__$1;
(statearr_38657_40604[(1)] = (15));

} else {
var statearr_38658_40605 = state_38632__$1;
(statearr_38658_40605[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (16))){
var inst_38611 = (state_38632[(11)]);
var state_38632__$1 = state_38632;
var statearr_38661_40606 = state_38632__$1;
(statearr_38661_40606[(2)] = inst_38611);

(statearr_38661_40606[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (10))){
var inst_38603 = (state_38632[(2)]);
var state_38632__$1 = state_38632;
var statearr_38662_40607 = state_38632__$1;
(statearr_38662_40607[(2)] = inst_38603);

(statearr_38662_40607[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (18))){
var inst_38614 = (state_38632[(2)]);
var state_38632__$1 = state_38632;
var statearr_38665_40608 = state_38632__$1;
(statearr_38665_40608[(2)] = inst_38614);

(statearr_38665_40608[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38633 === (8))){
var inst_38600 = cljs.core.async.close_BANG_(to);
var state_38632__$1 = state_38632;
var statearr_38666_40609 = state_38632__$1;
(statearr_38666_40609[(2)] = inst_38600);

(statearr_38666_40609[(1)] = (10));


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
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0 = (function (){
var statearr_38667 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_38667[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__);

(statearr_38667[(1)] = (1));

return statearr_38667;
});
var cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1 = (function (state_38632){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38632);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38668){var ex__37910__auto__ = e38668;
var statearr_38670_40610 = state_38632;
(statearr_38670_40610[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38632[(4)]))){
var statearr_38672_40611 = state_38632;
(statearr_38672_40611[(1)] = cljs.core.first((state_38632[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40613 = state_38632;
state_38632 = G__40613;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__ = function(state_38632){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1.call(this,state_38632);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__37907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_38679 = f__38027__auto__();
(statearr_38679[(6)] = c__38026__auto__);

return statearr_38679;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));

return c__38026__auto__;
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
var G__38705 = arguments.length;
switch (G__38705) {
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
var G__38748 = arguments.length;
switch (G__38748) {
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
var G__38793 = arguments.length;
switch (G__38793) {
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
var c__38026__auto___40623 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38855){
var state_val_38856 = (state_38855[(1)]);
if((state_val_38856 === (7))){
var inst_38851 = (state_38855[(2)]);
var state_38855__$1 = state_38855;
var statearr_38859_40624 = state_38855__$1;
(statearr_38859_40624[(2)] = inst_38851);

(statearr_38859_40624[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (1))){
var state_38855__$1 = state_38855;
var statearr_38861_40625 = state_38855__$1;
(statearr_38861_40625[(2)] = null);

(statearr_38861_40625[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (4))){
var inst_38824 = (state_38855[(7)]);
var inst_38824__$1 = (state_38855[(2)]);
var inst_38828 = (inst_38824__$1 == null);
var state_38855__$1 = (function (){var statearr_38862 = state_38855;
(statearr_38862[(7)] = inst_38824__$1);

return statearr_38862;
})();
if(cljs.core.truth_(inst_38828)){
var statearr_38863_40626 = state_38855__$1;
(statearr_38863_40626[(1)] = (5));

} else {
var statearr_38864_40627 = state_38855__$1;
(statearr_38864_40627[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (13))){
var state_38855__$1 = state_38855;
var statearr_38865_40628 = state_38855__$1;
(statearr_38865_40628[(2)] = null);

(statearr_38865_40628[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (6))){
var inst_38824 = (state_38855[(7)]);
var inst_38837 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_38824) : p.call(null, inst_38824));
var state_38855__$1 = state_38855;
if(cljs.core.truth_(inst_38837)){
var statearr_38867_40629 = state_38855__$1;
(statearr_38867_40629[(1)] = (9));

} else {
var statearr_38868_40630 = state_38855__$1;
(statearr_38868_40630[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (3))){
var inst_38853 = (state_38855[(2)]);
var state_38855__$1 = state_38855;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38855__$1,inst_38853);
} else {
if((state_val_38856 === (12))){
var state_38855__$1 = state_38855;
var statearr_38869_40631 = state_38855__$1;
(statearr_38869_40631[(2)] = null);

(statearr_38869_40631[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (2))){
var state_38855__$1 = state_38855;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38855__$1,(4),ch);
} else {
if((state_val_38856 === (11))){
var inst_38824 = (state_38855[(7)]);
var inst_38842 = (state_38855[(2)]);
var state_38855__$1 = state_38855;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38855__$1,(8),inst_38842,inst_38824);
} else {
if((state_val_38856 === (9))){
var state_38855__$1 = state_38855;
var statearr_38873_40632 = state_38855__$1;
(statearr_38873_40632[(2)] = tc);

(statearr_38873_40632[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (5))){
var inst_38831 = cljs.core.async.close_BANG_(tc);
var inst_38832 = cljs.core.async.close_BANG_(fc);
var state_38855__$1 = (function (){var statearr_38874 = state_38855;
(statearr_38874[(8)] = inst_38831);

return statearr_38874;
})();
var statearr_38875_40633 = state_38855__$1;
(statearr_38875_40633[(2)] = inst_38832);

(statearr_38875_40633[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (14))){
var inst_38849 = (state_38855[(2)]);
var state_38855__$1 = state_38855;
var statearr_38876_40634 = state_38855__$1;
(statearr_38876_40634[(2)] = inst_38849);

(statearr_38876_40634[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (10))){
var state_38855__$1 = state_38855;
var statearr_38877_40635 = state_38855__$1;
(statearr_38877_40635[(2)] = fc);

(statearr_38877_40635[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38856 === (8))){
var inst_38844 = (state_38855[(2)]);
var state_38855__$1 = state_38855;
if(cljs.core.truth_(inst_38844)){
var statearr_38879_40636 = state_38855__$1;
(statearr_38879_40636[(1)] = (12));

} else {
var statearr_38880_40637 = state_38855__$1;
(statearr_38880_40637[(1)] = (13));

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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_38881 = [null,null,null,null,null,null,null,null,null];
(statearr_38881[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_38881[(1)] = (1));

return statearr_38881;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_38855){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38855);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38884){var ex__37910__auto__ = e38884;
var statearr_38885_40638 = state_38855;
(statearr_38885_40638[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38855[(4)]))){
var statearr_38887_40639 = state_38855;
(statearr_38887_40639[(1)] = cljs.core.first((state_38855[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40640 = state_38855;
state_38855 = G__40640;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_38855){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_38855);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_38889 = f__38027__auto__();
(statearr_38889[(6)] = c__38026__auto___40623);

return statearr_38889;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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
var c__38026__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38917){
var state_val_38919 = (state_38917[(1)]);
if((state_val_38919 === (7))){
var inst_38913 = (state_38917[(2)]);
var state_38917__$1 = state_38917;
var statearr_38921_40641 = state_38917__$1;
(statearr_38921_40641[(2)] = inst_38913);

(statearr_38921_40641[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38919 === (1))){
var inst_38894 = init;
var inst_38895 = inst_38894;
var state_38917__$1 = (function (){var statearr_38922 = state_38917;
(statearr_38922[(7)] = inst_38895);

return statearr_38922;
})();
var statearr_38923_40642 = state_38917__$1;
(statearr_38923_40642[(2)] = null);

(statearr_38923_40642[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38919 === (4))){
var inst_38898 = (state_38917[(8)]);
var inst_38898__$1 = (state_38917[(2)]);
var inst_38899 = (inst_38898__$1 == null);
var state_38917__$1 = (function (){var statearr_38925 = state_38917;
(statearr_38925[(8)] = inst_38898__$1);

return statearr_38925;
})();
if(cljs.core.truth_(inst_38899)){
var statearr_38926_40643 = state_38917__$1;
(statearr_38926_40643[(1)] = (5));

} else {
var statearr_38927_40644 = state_38917__$1;
(statearr_38927_40644[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38919 === (6))){
var inst_38898 = (state_38917[(8)]);
var inst_38903 = (state_38917[(9)]);
var inst_38895 = (state_38917[(7)]);
var inst_38903__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_38895,inst_38898) : f.call(null, inst_38895,inst_38898));
var inst_38905 = cljs.core.reduced_QMARK_(inst_38903__$1);
var state_38917__$1 = (function (){var statearr_38929 = state_38917;
(statearr_38929[(9)] = inst_38903__$1);

return statearr_38929;
})();
if(inst_38905){
var statearr_38931_40646 = state_38917__$1;
(statearr_38931_40646[(1)] = (8));

} else {
var statearr_38933_40647 = state_38917__$1;
(statearr_38933_40647[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38919 === (3))){
var inst_38915 = (state_38917[(2)]);
var state_38917__$1 = state_38917;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38917__$1,inst_38915);
} else {
if((state_val_38919 === (2))){
var state_38917__$1 = state_38917;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38917__$1,(4),ch);
} else {
if((state_val_38919 === (9))){
var inst_38903 = (state_38917[(9)]);
var inst_38895 = inst_38903;
var state_38917__$1 = (function (){var statearr_38936 = state_38917;
(statearr_38936[(7)] = inst_38895);

return statearr_38936;
})();
var statearr_38937_40648 = state_38917__$1;
(statearr_38937_40648[(2)] = null);

(statearr_38937_40648[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38919 === (5))){
var inst_38895 = (state_38917[(7)]);
var state_38917__$1 = state_38917;
var statearr_38938_40649 = state_38917__$1;
(statearr_38938_40649[(2)] = inst_38895);

(statearr_38938_40649[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38919 === (10))){
var inst_38911 = (state_38917[(2)]);
var state_38917__$1 = state_38917;
var statearr_38941_40650 = state_38917__$1;
(statearr_38941_40650[(2)] = inst_38911);

(statearr_38941_40650[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38919 === (8))){
var inst_38903 = (state_38917[(9)]);
var inst_38907 = cljs.core.deref(inst_38903);
var state_38917__$1 = state_38917;
var statearr_38943_40651 = state_38917__$1;
(statearr_38943_40651[(2)] = inst_38907);

(statearr_38943_40651[(1)] = (10));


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
var cljs$core$async$reduce_$_state_machine__37907__auto__ = null;
var cljs$core$async$reduce_$_state_machine__37907__auto____0 = (function (){
var statearr_38944 = [null,null,null,null,null,null,null,null,null,null];
(statearr_38944[(0)] = cljs$core$async$reduce_$_state_machine__37907__auto__);

(statearr_38944[(1)] = (1));

return statearr_38944;
});
var cljs$core$async$reduce_$_state_machine__37907__auto____1 = (function (state_38917){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38917);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38945){var ex__37910__auto__ = e38945;
var statearr_38946_40652 = state_38917;
(statearr_38946_40652[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38917[(4)]))){
var statearr_38947_40653 = state_38917;
(statearr_38947_40653[(1)] = cljs.core.first((state_38917[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40654 = state_38917;
state_38917 = G__40654;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__37907__auto__ = function(state_38917){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__37907__auto____1.call(this,state_38917);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__37907__auto____0;
cljs$core$async$reduce_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__37907__auto____1;
return cljs$core$async$reduce_$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_38948 = f__38027__auto__();
(statearr_38948[(6)] = c__38026__auto__);

return statearr_38948;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));

return c__38026__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null, f));
var c__38026__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38955){
var state_val_38956 = (state_38955[(1)]);
if((state_val_38956 === (1))){
var inst_38950 = cljs.core.async.reduce(f__$1,init,ch);
var state_38955__$1 = state_38955;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_38955__$1,(2),inst_38950);
} else {
if((state_val_38956 === (2))){
var inst_38952 = (state_38955[(2)]);
var inst_38953 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_38952) : f__$1.call(null, inst_38952));
var state_38955__$1 = state_38955;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38955__$1,inst_38953);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__37907__auto__ = null;
var cljs$core$async$transduce_$_state_machine__37907__auto____0 = (function (){
var statearr_38957 = [null,null,null,null,null,null,null];
(statearr_38957[(0)] = cljs$core$async$transduce_$_state_machine__37907__auto__);

(statearr_38957[(1)] = (1));

return statearr_38957;
});
var cljs$core$async$transduce_$_state_machine__37907__auto____1 = (function (state_38955){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38955);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e38958){var ex__37910__auto__ = e38958;
var statearr_38959_40655 = state_38955;
(statearr_38959_40655[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38955[(4)]))){
var statearr_38963_40656 = state_38955;
(statearr_38963_40656[(1)] = cljs.core.first((state_38955[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40657 = state_38955;
state_38955 = G__40657;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__37907__auto__ = function(state_38955){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__37907__auto____1.call(this,state_38955);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__37907__auto____0;
cljs$core$async$transduce_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__37907__auto____1;
return cljs$core$async$transduce_$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_38964 = f__38027__auto__();
(statearr_38964[(6)] = c__38026__auto__);

return statearr_38964;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));

return c__38026__auto__;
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
var G__38966 = arguments.length;
switch (G__38966) {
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
var c__38026__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_38991){
var state_val_38992 = (state_38991[(1)]);
if((state_val_38992 === (7))){
var inst_38973 = (state_38991[(2)]);
var state_38991__$1 = state_38991;
var statearr_38993_40662 = state_38991__$1;
(statearr_38993_40662[(2)] = inst_38973);

(statearr_38993_40662[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (1))){
var inst_38967 = cljs.core.seq(coll);
var inst_38968 = inst_38967;
var state_38991__$1 = (function (){var statearr_38994 = state_38991;
(statearr_38994[(7)] = inst_38968);

return statearr_38994;
})();
var statearr_38995_40663 = state_38991__$1;
(statearr_38995_40663[(2)] = null);

(statearr_38995_40663[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (4))){
var inst_38968 = (state_38991[(7)]);
var inst_38971 = cljs.core.first(inst_38968);
var state_38991__$1 = state_38991;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_38991__$1,(7),ch,inst_38971);
} else {
if((state_val_38992 === (13))){
var inst_38985 = (state_38991[(2)]);
var state_38991__$1 = state_38991;
var statearr_38996_40664 = state_38991__$1;
(statearr_38996_40664[(2)] = inst_38985);

(statearr_38996_40664[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (6))){
var inst_38976 = (state_38991[(2)]);
var state_38991__$1 = state_38991;
if(cljs.core.truth_(inst_38976)){
var statearr_38997_40665 = state_38991__$1;
(statearr_38997_40665[(1)] = (8));

} else {
var statearr_38998_40666 = state_38991__$1;
(statearr_38998_40666[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (3))){
var inst_38989 = (state_38991[(2)]);
var state_38991__$1 = state_38991;
return cljs.core.async.impl.ioc_helpers.return_chan(state_38991__$1,inst_38989);
} else {
if((state_val_38992 === (12))){
var state_38991__$1 = state_38991;
var statearr_38999_40667 = state_38991__$1;
(statearr_38999_40667[(2)] = null);

(statearr_38999_40667[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (2))){
var inst_38968 = (state_38991[(7)]);
var state_38991__$1 = state_38991;
if(cljs.core.truth_(inst_38968)){
var statearr_39000_40668 = state_38991__$1;
(statearr_39000_40668[(1)] = (4));

} else {
var statearr_39001_40669 = state_38991__$1;
(statearr_39001_40669[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (11))){
var inst_38982 = cljs.core.async.close_BANG_(ch);
var state_38991__$1 = state_38991;
var statearr_39002_40670 = state_38991__$1;
(statearr_39002_40670[(2)] = inst_38982);

(statearr_39002_40670[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (9))){
var state_38991__$1 = state_38991;
if(cljs.core.truth_(close_QMARK_)){
var statearr_39003_40671 = state_38991__$1;
(statearr_39003_40671[(1)] = (11));

} else {
var statearr_39004_40672 = state_38991__$1;
(statearr_39004_40672[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (5))){
var inst_38968 = (state_38991[(7)]);
var state_38991__$1 = state_38991;
var statearr_39006_40673 = state_38991__$1;
(statearr_39006_40673[(2)] = inst_38968);

(statearr_39006_40673[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (10))){
var inst_38987 = (state_38991[(2)]);
var state_38991__$1 = state_38991;
var statearr_39007_40674 = state_38991__$1;
(statearr_39007_40674[(2)] = inst_38987);

(statearr_39007_40674[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_38992 === (8))){
var inst_38968 = (state_38991[(7)]);
var inst_38978 = cljs.core.next(inst_38968);
var inst_38968__$1 = inst_38978;
var state_38991__$1 = (function (){var statearr_39009 = state_38991;
(statearr_39009[(7)] = inst_38968__$1);

return statearr_39009;
})();
var statearr_39010_40675 = state_38991__$1;
(statearr_39010_40675[(2)] = null);

(statearr_39010_40675[(1)] = (2));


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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_39011 = [null,null,null,null,null,null,null,null];
(statearr_39011[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_39011[(1)] = (1));

return statearr_39011;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_38991){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_38991);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e39012){var ex__37910__auto__ = e39012;
var statearr_39013_40676 = state_38991;
(statearr_39013_40676[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_38991[(4)]))){
var statearr_39014_40677 = state_38991;
(statearr_39014_40677[(1)] = cljs.core.first((state_38991[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40678 = state_38991;
state_38991 = G__40678;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_38991){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_38991);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_39015 = f__38027__auto__();
(statearr_39015[(6)] = c__38026__auto__);

return statearr_39015;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));

return c__38026__auto__;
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
var G__39017 = arguments.length;
switch (G__39017) {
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

var cljs$core$async$Mux$muxch_STAR_$dyn_40680 = (function (_){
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
return cljs$core$async$Mux$muxch_STAR_$dyn_40680(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_40682 = (function (m,ch,close_QMARK_){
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
return cljs$core$async$Mult$tap_STAR_$dyn_40682(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_40684 = (function (m,ch){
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
return cljs$core$async$Mult$untap_STAR_$dyn_40684(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_40685 = (function (m){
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
return cljs$core$async$Mult$untap_all_STAR_$dyn_40685(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39018 = (function (ch,cs,meta39019){
this.ch = ch;
this.cs = cs;
this.meta39019 = meta39019;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39020,meta39019__$1){
var self__ = this;
var _39020__$1 = this;
return (new cljs.core.async.t_cljs$core$async39018(self__.ch,self__.cs,meta39019__$1));
}));

(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39020){
var self__ = this;
var _39020__$1 = this;
return self__.meta39019;
}));

(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async39018.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async39018.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta39019","meta39019",1713217933,null)], null);
}));

(cljs.core.async.t_cljs$core$async39018.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39018.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39018");

(cljs.core.async.t_cljs$core$async39018.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39018");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39018.
 */
cljs.core.async.__GT_t_cljs$core$async39018 = (function cljs$core$async$__GT_t_cljs$core$async39018(ch,cs,meta39019){
return (new cljs.core.async.t_cljs$core$async39018(ch,cs,meta39019));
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
var m = (new cljs.core.async.t_cljs$core$async39018(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__38026__auto___40686 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_39155){
var state_val_39156 = (state_39155[(1)]);
if((state_val_39156 === (7))){
var inst_39151 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39157_40687 = state_39155__$1;
(statearr_39157_40687[(2)] = inst_39151);

(statearr_39157_40687[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (20))){
var inst_39056 = (state_39155[(7)]);
var inst_39068 = cljs.core.first(inst_39056);
var inst_39069 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39068,(0),null);
var inst_39070 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39068,(1),null);
var state_39155__$1 = (function (){var statearr_39158 = state_39155;
(statearr_39158[(8)] = inst_39069);

return statearr_39158;
})();
if(cljs.core.truth_(inst_39070)){
var statearr_39159_40688 = state_39155__$1;
(statearr_39159_40688[(1)] = (22));

} else {
var statearr_39160_40689 = state_39155__$1;
(statearr_39160_40689[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (27))){
var inst_39025 = (state_39155[(9)]);
var inst_39105 = (state_39155[(10)]);
var inst_39100 = (state_39155[(11)]);
var inst_39098 = (state_39155[(12)]);
var inst_39105__$1 = cljs.core._nth(inst_39098,inst_39100);
var inst_39106 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_39105__$1,inst_39025,done);
var state_39155__$1 = (function (){var statearr_39161 = state_39155;
(statearr_39161[(10)] = inst_39105__$1);

return statearr_39161;
})();
if(cljs.core.truth_(inst_39106)){
var statearr_39162_40690 = state_39155__$1;
(statearr_39162_40690[(1)] = (30));

} else {
var statearr_39163_40691 = state_39155__$1;
(statearr_39163_40691[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (1))){
var state_39155__$1 = state_39155;
var statearr_39164_40692 = state_39155__$1;
(statearr_39164_40692[(2)] = null);

(statearr_39164_40692[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (24))){
var inst_39056 = (state_39155[(7)]);
var inst_39075 = (state_39155[(2)]);
var inst_39076 = cljs.core.next(inst_39056);
var inst_39034 = inst_39076;
var inst_39035 = null;
var inst_39036 = (0);
var inst_39037 = (0);
var state_39155__$1 = (function (){var statearr_39165 = state_39155;
(statearr_39165[(13)] = inst_39075);

(statearr_39165[(14)] = inst_39034);

(statearr_39165[(15)] = inst_39035);

(statearr_39165[(16)] = inst_39037);

(statearr_39165[(17)] = inst_39036);

return statearr_39165;
})();
var statearr_39166_40694 = state_39155__$1;
(statearr_39166_40694[(2)] = null);

(statearr_39166_40694[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (39))){
var state_39155__$1 = state_39155;
var statearr_39170_40696 = state_39155__$1;
(statearr_39170_40696[(2)] = null);

(statearr_39170_40696[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (4))){
var inst_39025 = (state_39155[(9)]);
var inst_39025__$1 = (state_39155[(2)]);
var inst_39026 = (inst_39025__$1 == null);
var state_39155__$1 = (function (){var statearr_39171 = state_39155;
(statearr_39171[(9)] = inst_39025__$1);

return statearr_39171;
})();
if(cljs.core.truth_(inst_39026)){
var statearr_39172_40698 = state_39155__$1;
(statearr_39172_40698[(1)] = (5));

} else {
var statearr_39173_40699 = state_39155__$1;
(statearr_39173_40699[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (15))){
var inst_39034 = (state_39155[(14)]);
var inst_39035 = (state_39155[(15)]);
var inst_39037 = (state_39155[(16)]);
var inst_39036 = (state_39155[(17)]);
var inst_39052 = (state_39155[(2)]);
var inst_39053 = (inst_39037 + (1));
var tmp39167 = inst_39034;
var tmp39168 = inst_39035;
var tmp39169 = inst_39036;
var inst_39034__$1 = tmp39167;
var inst_39035__$1 = tmp39168;
var inst_39036__$1 = tmp39169;
var inst_39037__$1 = inst_39053;
var state_39155__$1 = (function (){var statearr_39174 = state_39155;
(statearr_39174[(14)] = inst_39034__$1);

(statearr_39174[(15)] = inst_39035__$1);

(statearr_39174[(16)] = inst_39037__$1);

(statearr_39174[(17)] = inst_39036__$1);

(statearr_39174[(18)] = inst_39052);

return statearr_39174;
})();
var statearr_39175_40700 = state_39155__$1;
(statearr_39175_40700[(2)] = null);

(statearr_39175_40700[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (21))){
var inst_39079 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39179_40701 = state_39155__$1;
(statearr_39179_40701[(2)] = inst_39079);

(statearr_39179_40701[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (31))){
var inst_39105 = (state_39155[(10)]);
var inst_39109 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_39105);
var state_39155__$1 = state_39155;
var statearr_39180_40702 = state_39155__$1;
(statearr_39180_40702[(2)] = inst_39109);

(statearr_39180_40702[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (32))){
var inst_39100 = (state_39155[(11)]);
var inst_39099 = (state_39155[(19)]);
var inst_39097 = (state_39155[(20)]);
var inst_39098 = (state_39155[(12)]);
var inst_39111 = (state_39155[(2)]);
var inst_39112 = (inst_39100 + (1));
var tmp39176 = inst_39099;
var tmp39177 = inst_39097;
var tmp39178 = inst_39098;
var inst_39097__$1 = tmp39177;
var inst_39098__$1 = tmp39178;
var inst_39099__$1 = tmp39176;
var inst_39100__$1 = inst_39112;
var state_39155__$1 = (function (){var statearr_39181 = state_39155;
(statearr_39181[(21)] = inst_39111);

(statearr_39181[(11)] = inst_39100__$1);

(statearr_39181[(19)] = inst_39099__$1);

(statearr_39181[(20)] = inst_39097__$1);

(statearr_39181[(12)] = inst_39098__$1);

return statearr_39181;
})();
var statearr_39182_40703 = state_39155__$1;
(statearr_39182_40703[(2)] = null);

(statearr_39182_40703[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (40))){
var inst_39124 = (state_39155[(22)]);
var inst_39128 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_39124);
var state_39155__$1 = state_39155;
var statearr_39183_40704 = state_39155__$1;
(statearr_39183_40704[(2)] = inst_39128);

(statearr_39183_40704[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (33))){
var inst_39115 = (state_39155[(23)]);
var inst_39117 = cljs.core.chunked_seq_QMARK_(inst_39115);
var state_39155__$1 = state_39155;
if(inst_39117){
var statearr_39184_40705 = state_39155__$1;
(statearr_39184_40705[(1)] = (36));

} else {
var statearr_39185_40706 = state_39155__$1;
(statearr_39185_40706[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (13))){
var inst_39046 = (state_39155[(24)]);
var inst_39049 = cljs.core.async.close_BANG_(inst_39046);
var state_39155__$1 = state_39155;
var statearr_39186_40707 = state_39155__$1;
(statearr_39186_40707[(2)] = inst_39049);

(statearr_39186_40707[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (22))){
var inst_39069 = (state_39155[(8)]);
var inst_39072 = cljs.core.async.close_BANG_(inst_39069);
var state_39155__$1 = state_39155;
var statearr_39187_40708 = state_39155__$1;
(statearr_39187_40708[(2)] = inst_39072);

(statearr_39187_40708[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (36))){
var inst_39115 = (state_39155[(23)]);
var inst_39119 = cljs.core.chunk_first(inst_39115);
var inst_39120 = cljs.core.chunk_rest(inst_39115);
var inst_39121 = cljs.core.count(inst_39119);
var inst_39097 = inst_39120;
var inst_39098 = inst_39119;
var inst_39099 = inst_39121;
var inst_39100 = (0);
var state_39155__$1 = (function (){var statearr_39188 = state_39155;
(statearr_39188[(11)] = inst_39100);

(statearr_39188[(19)] = inst_39099);

(statearr_39188[(20)] = inst_39097);

(statearr_39188[(12)] = inst_39098);

return statearr_39188;
})();
var statearr_39189_40709 = state_39155__$1;
(statearr_39189_40709[(2)] = null);

(statearr_39189_40709[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (41))){
var inst_39115 = (state_39155[(23)]);
var inst_39130 = (state_39155[(2)]);
var inst_39131 = cljs.core.next(inst_39115);
var inst_39097 = inst_39131;
var inst_39098 = null;
var inst_39099 = (0);
var inst_39100 = (0);
var state_39155__$1 = (function (){var statearr_39190 = state_39155;
(statearr_39190[(25)] = inst_39130);

(statearr_39190[(11)] = inst_39100);

(statearr_39190[(19)] = inst_39099);

(statearr_39190[(20)] = inst_39097);

(statearr_39190[(12)] = inst_39098);

return statearr_39190;
})();
var statearr_39191_40710 = state_39155__$1;
(statearr_39191_40710[(2)] = null);

(statearr_39191_40710[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (43))){
var state_39155__$1 = state_39155;
var statearr_39192_40711 = state_39155__$1;
(statearr_39192_40711[(2)] = null);

(statearr_39192_40711[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (29))){
var inst_39139 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39193_40712 = state_39155__$1;
(statearr_39193_40712[(2)] = inst_39139);

(statearr_39193_40712[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (44))){
var inst_39148 = (state_39155[(2)]);
var state_39155__$1 = (function (){var statearr_39195 = state_39155;
(statearr_39195[(26)] = inst_39148);

return statearr_39195;
})();
var statearr_39197_40713 = state_39155__$1;
(statearr_39197_40713[(2)] = null);

(statearr_39197_40713[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (6))){
var inst_39089 = (state_39155[(27)]);
var inst_39088 = cljs.core.deref(cs);
var inst_39089__$1 = cljs.core.keys(inst_39088);
var inst_39090 = cljs.core.count(inst_39089__$1);
var inst_39091 = cljs.core.reset_BANG_(dctr,inst_39090);
var inst_39096 = cljs.core.seq(inst_39089__$1);
var inst_39097 = inst_39096;
var inst_39098 = null;
var inst_39099 = (0);
var inst_39100 = (0);
var state_39155__$1 = (function (){var statearr_39198 = state_39155;
(statearr_39198[(11)] = inst_39100);

(statearr_39198[(19)] = inst_39099);

(statearr_39198[(20)] = inst_39097);

(statearr_39198[(27)] = inst_39089__$1);

(statearr_39198[(12)] = inst_39098);

(statearr_39198[(28)] = inst_39091);

return statearr_39198;
})();
var statearr_39199_40714 = state_39155__$1;
(statearr_39199_40714[(2)] = null);

(statearr_39199_40714[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (28))){
var inst_39097 = (state_39155[(20)]);
var inst_39115 = (state_39155[(23)]);
var inst_39115__$1 = cljs.core.seq(inst_39097);
var state_39155__$1 = (function (){var statearr_39200 = state_39155;
(statearr_39200[(23)] = inst_39115__$1);

return statearr_39200;
})();
if(inst_39115__$1){
var statearr_39201_40715 = state_39155__$1;
(statearr_39201_40715[(1)] = (33));

} else {
var statearr_39202_40716 = state_39155__$1;
(statearr_39202_40716[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (25))){
var inst_39100 = (state_39155[(11)]);
var inst_39099 = (state_39155[(19)]);
var inst_39102 = (inst_39100 < inst_39099);
var inst_39103 = inst_39102;
var state_39155__$1 = state_39155;
if(cljs.core.truth_(inst_39103)){
var statearr_39203_40717 = state_39155__$1;
(statearr_39203_40717[(1)] = (27));

} else {
var statearr_39204_40718 = state_39155__$1;
(statearr_39204_40718[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (34))){
var state_39155__$1 = state_39155;
var statearr_39205_40719 = state_39155__$1;
(statearr_39205_40719[(2)] = null);

(statearr_39205_40719[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (17))){
var state_39155__$1 = state_39155;
var statearr_39206_40720 = state_39155__$1;
(statearr_39206_40720[(2)] = null);

(statearr_39206_40720[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (3))){
var inst_39153 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39155__$1,inst_39153);
} else {
if((state_val_39156 === (12))){
var inst_39084 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39207_40721 = state_39155__$1;
(statearr_39207_40721[(2)] = inst_39084);

(statearr_39207_40721[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (2))){
var state_39155__$1 = state_39155;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39155__$1,(4),ch);
} else {
if((state_val_39156 === (23))){
var state_39155__$1 = state_39155;
var statearr_39212_40722 = state_39155__$1;
(statearr_39212_40722[(2)] = null);

(statearr_39212_40722[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (35))){
var inst_39137 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39213_40723 = state_39155__$1;
(statearr_39213_40723[(2)] = inst_39137);

(statearr_39213_40723[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (19))){
var inst_39056 = (state_39155[(7)]);
var inst_39060 = cljs.core.chunk_first(inst_39056);
var inst_39061 = cljs.core.chunk_rest(inst_39056);
var inst_39062 = cljs.core.count(inst_39060);
var inst_39034 = inst_39061;
var inst_39035 = inst_39060;
var inst_39036 = inst_39062;
var inst_39037 = (0);
var state_39155__$1 = (function (){var statearr_39218 = state_39155;
(statearr_39218[(14)] = inst_39034);

(statearr_39218[(15)] = inst_39035);

(statearr_39218[(16)] = inst_39037);

(statearr_39218[(17)] = inst_39036);

return statearr_39218;
})();
var statearr_39219_40724 = state_39155__$1;
(statearr_39219_40724[(2)] = null);

(statearr_39219_40724[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (11))){
var inst_39056 = (state_39155[(7)]);
var inst_39034 = (state_39155[(14)]);
var inst_39056__$1 = cljs.core.seq(inst_39034);
var state_39155__$1 = (function (){var statearr_39221 = state_39155;
(statearr_39221[(7)] = inst_39056__$1);

return statearr_39221;
})();
if(inst_39056__$1){
var statearr_39222_40725 = state_39155__$1;
(statearr_39222_40725[(1)] = (16));

} else {
var statearr_39223_40726 = state_39155__$1;
(statearr_39223_40726[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (9))){
var inst_39086 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39224_40727 = state_39155__$1;
(statearr_39224_40727[(2)] = inst_39086);

(statearr_39224_40727[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (5))){
var inst_39032 = cljs.core.deref(cs);
var inst_39033 = cljs.core.seq(inst_39032);
var inst_39034 = inst_39033;
var inst_39035 = null;
var inst_39036 = (0);
var inst_39037 = (0);
var state_39155__$1 = (function (){var statearr_39225 = state_39155;
(statearr_39225[(14)] = inst_39034);

(statearr_39225[(15)] = inst_39035);

(statearr_39225[(16)] = inst_39037);

(statearr_39225[(17)] = inst_39036);

return statearr_39225;
})();
var statearr_39226_40728 = state_39155__$1;
(statearr_39226_40728[(2)] = null);

(statearr_39226_40728[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (14))){
var state_39155__$1 = state_39155;
var statearr_39227_40729 = state_39155__$1;
(statearr_39227_40729[(2)] = null);

(statearr_39227_40729[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (45))){
var inst_39145 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39228_40730 = state_39155__$1;
(statearr_39228_40730[(2)] = inst_39145);

(statearr_39228_40730[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (26))){
var inst_39089 = (state_39155[(27)]);
var inst_39141 = (state_39155[(2)]);
var inst_39142 = cljs.core.seq(inst_39089);
var state_39155__$1 = (function (){var statearr_39229 = state_39155;
(statearr_39229[(29)] = inst_39141);

return statearr_39229;
})();
if(inst_39142){
var statearr_39230_40731 = state_39155__$1;
(statearr_39230_40731[(1)] = (42));

} else {
var statearr_39231_40732 = state_39155__$1;
(statearr_39231_40732[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (16))){
var inst_39056 = (state_39155[(7)]);
var inst_39058 = cljs.core.chunked_seq_QMARK_(inst_39056);
var state_39155__$1 = state_39155;
if(inst_39058){
var statearr_39232_40733 = state_39155__$1;
(statearr_39232_40733[(1)] = (19));

} else {
var statearr_39233_40734 = state_39155__$1;
(statearr_39233_40734[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (38))){
var inst_39134 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39234_40735 = state_39155__$1;
(statearr_39234_40735[(2)] = inst_39134);

(statearr_39234_40735[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (30))){
var state_39155__$1 = state_39155;
var statearr_39235_40736 = state_39155__$1;
(statearr_39235_40736[(2)] = null);

(statearr_39235_40736[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (10))){
var inst_39035 = (state_39155[(15)]);
var inst_39037 = (state_39155[(16)]);
var inst_39045 = cljs.core._nth(inst_39035,inst_39037);
var inst_39046 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39045,(0),null);
var inst_39047 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39045,(1),null);
var state_39155__$1 = (function (){var statearr_39236 = state_39155;
(statearr_39236[(24)] = inst_39046);

return statearr_39236;
})();
if(cljs.core.truth_(inst_39047)){
var statearr_39237_40737 = state_39155__$1;
(statearr_39237_40737[(1)] = (13));

} else {
var statearr_39238_40738 = state_39155__$1;
(statearr_39238_40738[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (18))){
var inst_39082 = (state_39155[(2)]);
var state_39155__$1 = state_39155;
var statearr_39239_40739 = state_39155__$1;
(statearr_39239_40739[(2)] = inst_39082);

(statearr_39239_40739[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (42))){
var state_39155__$1 = state_39155;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39155__$1,(45),dchan);
} else {
if((state_val_39156 === (37))){
var inst_39025 = (state_39155[(9)]);
var inst_39115 = (state_39155[(23)]);
var inst_39124 = (state_39155[(22)]);
var inst_39124__$1 = cljs.core.first(inst_39115);
var inst_39125 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_39124__$1,inst_39025,done);
var state_39155__$1 = (function (){var statearr_39240 = state_39155;
(statearr_39240[(22)] = inst_39124__$1);

return statearr_39240;
})();
if(cljs.core.truth_(inst_39125)){
var statearr_39241_40744 = state_39155__$1;
(statearr_39241_40744[(1)] = (39));

} else {
var statearr_39242_40745 = state_39155__$1;
(statearr_39242_40745[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39156 === (8))){
var inst_39037 = (state_39155[(16)]);
var inst_39036 = (state_39155[(17)]);
var inst_39039 = (inst_39037 < inst_39036);
var inst_39040 = inst_39039;
var state_39155__$1 = state_39155;
if(cljs.core.truth_(inst_39040)){
var statearr_39247_40746 = state_39155__$1;
(statearr_39247_40746[(1)] = (10));

} else {
var statearr_39248_40747 = state_39155__$1;
(statearr_39248_40747[(1)] = (11));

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
var cljs$core$async$mult_$_state_machine__37907__auto__ = null;
var cljs$core$async$mult_$_state_machine__37907__auto____0 = (function (){
var statearr_39249 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39249[(0)] = cljs$core$async$mult_$_state_machine__37907__auto__);

(statearr_39249[(1)] = (1));

return statearr_39249;
});
var cljs$core$async$mult_$_state_machine__37907__auto____1 = (function (state_39155){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_39155);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e39253){var ex__37910__auto__ = e39253;
var statearr_39254_40752 = state_39155;
(statearr_39254_40752[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_39155[(4)]))){
var statearr_39256_40753 = state_39155;
(statearr_39256_40753[(1)] = cljs.core.first((state_39155[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40754 = state_39155;
state_39155 = G__40754;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__37907__auto__ = function(state_39155){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__37907__auto____1.call(this,state_39155);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__37907__auto____0;
cljs$core$async$mult_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__37907__auto____1;
return cljs$core$async$mult_$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_39257 = f__38027__auto__();
(statearr_39257[(6)] = c__38026__auto___40686);

return statearr_39257;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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
var G__39263 = arguments.length;
switch (G__39263) {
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

var cljs$core$async$Mix$admix_STAR_$dyn_40757 = (function (m,ch){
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
return cljs$core$async$Mix$admix_STAR_$dyn_40757(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_40758 = (function (m,ch){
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
return cljs$core$async$Mix$unmix_STAR_$dyn_40758(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_40759 = (function (m){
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
return cljs$core$async$Mix$unmix_all_STAR_$dyn_40759(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_40760 = (function (m,state_map){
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
return cljs$core$async$Mix$toggle_STAR_$dyn_40760(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_40761 = (function (m,mode){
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
return cljs$core$async$Mix$solo_mode_STAR_$dyn_40761(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___40762 = arguments.length;
var i__5727__auto___40763 = (0);
while(true){
if((i__5727__auto___40763 < len__5726__auto___40762)){
args__5732__auto__.push((arguments[i__5727__auto___40763]));

var G__40764 = (i__5727__auto___40763 + (1));
i__5727__auto___40763 = G__40764;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__39298){
var map__39299 = p__39298;
var map__39299__$1 = cljs.core.__destructure_map(map__39299);
var opts = map__39299__$1;
var statearr_39304_40765 = state;
(statearr_39304_40765[(1)] = cont_block);


var temp__5823__auto__ = cljs.core.async.do_alts((function (val){
var statearr_39308_40767 = state;
(statearr_39308_40767[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5823__auto__)){
var cb = temp__5823__auto__;
var statearr_39310_40768 = state;
(statearr_39310_40768[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq39294){
var G__39295 = cljs.core.first(seq39294);
var seq39294__$1 = cljs.core.next(seq39294);
var G__39296 = cljs.core.first(seq39294__$1);
var seq39294__$2 = cljs.core.next(seq39294__$1);
var G__39297 = cljs.core.first(seq39294__$2);
var seq39294__$3 = cljs.core.next(seq39294__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39295,G__39296,G__39297,seq39294__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39323 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta39324){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta39324 = meta39324;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39325,meta39324__$1){
var self__ = this;
var _39325__$1 = this;
return (new cljs.core.async.t_cljs$core$async39323(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta39324__$1));
}));

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39325){
var self__ = this;
var _39325__$1 = this;
return self__.meta39324;
}));

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39323.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null, mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async39323.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta39324","meta39324",-470132121,null)], null);
}));

(cljs.core.async.t_cljs$core$async39323.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39323.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39323");

(cljs.core.async.t_cljs$core$async39323.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39323");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39323.
 */
cljs.core.async.__GT_t_cljs$core$async39323 = (function cljs$core$async$__GT_t_cljs$core$async39323(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta39324){
return (new cljs.core.async.t_cljs$core$async39323(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta39324));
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
var m = (new cljs.core.async.t_cljs$core$async39323(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__38026__auto___40775 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_39414){
var state_val_39415 = (state_39414[(1)]);
if((state_val_39415 === (7))){
var inst_39374 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
if(cljs.core.truth_(inst_39374)){
var statearr_39416_40777 = state_39414__$1;
(statearr_39416_40777[(1)] = (8));

} else {
var statearr_39417_40778 = state_39414__$1;
(statearr_39417_40778[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (20))){
var inst_39366 = (state_39414[(7)]);
var state_39414__$1 = state_39414;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39414__$1,(23),out,inst_39366);
} else {
if((state_val_39415 === (1))){
var inst_39346 = calc_state();
var inst_39347 = cljs.core.__destructure_map(inst_39346);
var inst_39348 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39347,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_39349 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39347,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_39350 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39347,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_39351 = inst_39346;
var state_39414__$1 = (function (){var statearr_39422 = state_39414;
(statearr_39422[(8)] = inst_39348);

(statearr_39422[(9)] = inst_39350);

(statearr_39422[(10)] = inst_39351);

(statearr_39422[(11)] = inst_39349);

return statearr_39422;
})();
var statearr_39423_40780 = state_39414__$1;
(statearr_39423_40780[(2)] = null);

(statearr_39423_40780[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (24))){
var inst_39354 = (state_39414[(12)]);
var inst_39351 = inst_39354;
var state_39414__$1 = (function (){var statearr_39424 = state_39414;
(statearr_39424[(10)] = inst_39351);

return statearr_39424;
})();
var statearr_39425_40781 = state_39414__$1;
(statearr_39425_40781[(2)] = null);

(statearr_39425_40781[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (4))){
var inst_39366 = (state_39414[(7)]);
var inst_39368 = (state_39414[(13)]);
var inst_39365 = (state_39414[(2)]);
var inst_39366__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39365,(0),null);
var inst_39367 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39365,(1),null);
var inst_39368__$1 = (inst_39366__$1 == null);
var state_39414__$1 = (function (){var statearr_39427 = state_39414;
(statearr_39427[(7)] = inst_39366__$1);

(statearr_39427[(14)] = inst_39367);

(statearr_39427[(13)] = inst_39368__$1);

return statearr_39427;
})();
if(cljs.core.truth_(inst_39368__$1)){
var statearr_39428_40782 = state_39414__$1;
(statearr_39428_40782[(1)] = (5));

} else {
var statearr_39429_40783 = state_39414__$1;
(statearr_39429_40783[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (15))){
var inst_39355 = (state_39414[(15)]);
var inst_39388 = (state_39414[(16)]);
var inst_39388__$1 = cljs.core.empty_QMARK_(inst_39355);
var state_39414__$1 = (function (){var statearr_39430 = state_39414;
(statearr_39430[(16)] = inst_39388__$1);

return statearr_39430;
})();
if(inst_39388__$1){
var statearr_39431_40784 = state_39414__$1;
(statearr_39431_40784[(1)] = (17));

} else {
var statearr_39432_40785 = state_39414__$1;
(statearr_39432_40785[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (21))){
var inst_39354 = (state_39414[(12)]);
var inst_39351 = inst_39354;
var state_39414__$1 = (function (){var statearr_39433 = state_39414;
(statearr_39433[(10)] = inst_39351);

return statearr_39433;
})();
var statearr_39434_40786 = state_39414__$1;
(statearr_39434_40786[(2)] = null);

(statearr_39434_40786[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (13))){
var inst_39381 = (state_39414[(2)]);
var inst_39382 = calc_state();
var inst_39351 = inst_39382;
var state_39414__$1 = (function (){var statearr_39436 = state_39414;
(statearr_39436[(17)] = inst_39381);

(statearr_39436[(10)] = inst_39351);

return statearr_39436;
})();
var statearr_39437_40787 = state_39414__$1;
(statearr_39437_40787[(2)] = null);

(statearr_39437_40787[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (22))){
var inst_39408 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
var statearr_39439_40788 = state_39414__$1;
(statearr_39439_40788[(2)] = inst_39408);

(statearr_39439_40788[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (6))){
var inst_39367 = (state_39414[(14)]);
var inst_39372 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_39367,change);
var state_39414__$1 = state_39414;
var statearr_39440_40789 = state_39414__$1;
(statearr_39440_40789[(2)] = inst_39372);

(statearr_39440_40789[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (25))){
var state_39414__$1 = state_39414;
var statearr_39441_40790 = state_39414__$1;
(statearr_39441_40790[(2)] = null);

(statearr_39441_40790[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (17))){
var inst_39356 = (state_39414[(18)]);
var inst_39367 = (state_39414[(14)]);
var inst_39390 = (inst_39356.cljs$core$IFn$_invoke$arity$1 ? inst_39356.cljs$core$IFn$_invoke$arity$1(inst_39367) : inst_39356.call(null, inst_39367));
var inst_39391 = cljs.core.not(inst_39390);
var state_39414__$1 = state_39414;
var statearr_39442_40793 = state_39414__$1;
(statearr_39442_40793[(2)] = inst_39391);

(statearr_39442_40793[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (3))){
var inst_39412 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39414__$1,inst_39412);
} else {
if((state_val_39415 === (12))){
var state_39414__$1 = state_39414;
var statearr_39443_40794 = state_39414__$1;
(statearr_39443_40794[(2)] = null);

(statearr_39443_40794[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (2))){
var inst_39351 = (state_39414[(10)]);
var inst_39354 = (state_39414[(12)]);
var inst_39354__$1 = cljs.core.__destructure_map(inst_39351);
var inst_39355 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39354__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_39356 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39354__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_39357 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39354__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_39414__$1 = (function (){var statearr_39444 = state_39414;
(statearr_39444[(15)] = inst_39355);

(statearr_39444[(18)] = inst_39356);

(statearr_39444[(12)] = inst_39354__$1);

return statearr_39444;
})();
return cljs.core.async.ioc_alts_BANG_(state_39414__$1,(4),inst_39357);
} else {
if((state_val_39415 === (23))){
var inst_39399 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
if(cljs.core.truth_(inst_39399)){
var statearr_39445_40796 = state_39414__$1;
(statearr_39445_40796[(1)] = (24));

} else {
var statearr_39446_40797 = state_39414__$1;
(statearr_39446_40797[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (19))){
var inst_39394 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
var statearr_39447_40798 = state_39414__$1;
(statearr_39447_40798[(2)] = inst_39394);

(statearr_39447_40798[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (11))){
var inst_39367 = (state_39414[(14)]);
var inst_39378 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_39367);
var state_39414__$1 = state_39414;
var statearr_39448_40799 = state_39414__$1;
(statearr_39448_40799[(2)] = inst_39378);

(statearr_39448_40799[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (9))){
var inst_39385 = (state_39414[(19)]);
var inst_39355 = (state_39414[(15)]);
var inst_39367 = (state_39414[(14)]);
var inst_39385__$1 = (inst_39355.cljs$core$IFn$_invoke$arity$1 ? inst_39355.cljs$core$IFn$_invoke$arity$1(inst_39367) : inst_39355.call(null, inst_39367));
var state_39414__$1 = (function (){var statearr_39449 = state_39414;
(statearr_39449[(19)] = inst_39385__$1);

return statearr_39449;
})();
if(cljs.core.truth_(inst_39385__$1)){
var statearr_39450_40800 = state_39414__$1;
(statearr_39450_40800[(1)] = (14));

} else {
var statearr_39451_40801 = state_39414__$1;
(statearr_39451_40801[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (5))){
var inst_39368 = (state_39414[(13)]);
var state_39414__$1 = state_39414;
var statearr_39452_40802 = state_39414__$1;
(statearr_39452_40802[(2)] = inst_39368);

(statearr_39452_40802[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (14))){
var inst_39385 = (state_39414[(19)]);
var state_39414__$1 = state_39414;
var statearr_39453_40803 = state_39414__$1;
(statearr_39453_40803[(2)] = inst_39385);

(statearr_39453_40803[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (26))){
var inst_39404 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
var statearr_39454_40804 = state_39414__$1;
(statearr_39454_40804[(2)] = inst_39404);

(statearr_39454_40804[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (16))){
var inst_39396 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
if(cljs.core.truth_(inst_39396)){
var statearr_39455_40806 = state_39414__$1;
(statearr_39455_40806[(1)] = (20));

} else {
var statearr_39456_40807 = state_39414__$1;
(statearr_39456_40807[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (10))){
var inst_39410 = (state_39414[(2)]);
var state_39414__$1 = state_39414;
var statearr_39457_40808 = state_39414__$1;
(statearr_39457_40808[(2)] = inst_39410);

(statearr_39457_40808[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (18))){
var inst_39388 = (state_39414[(16)]);
var state_39414__$1 = state_39414;
var statearr_39458_40810 = state_39414__$1;
(statearr_39458_40810[(2)] = inst_39388);

(statearr_39458_40810[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39415 === (8))){
var inst_39366 = (state_39414[(7)]);
var inst_39376 = (inst_39366 == null);
var state_39414__$1 = state_39414;
if(cljs.core.truth_(inst_39376)){
var statearr_39459_40811 = state_39414__$1;
(statearr_39459_40811[(1)] = (11));

} else {
var statearr_39460_40812 = state_39414__$1;
(statearr_39460_40812[(1)] = (12));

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
var cljs$core$async$mix_$_state_machine__37907__auto__ = null;
var cljs$core$async$mix_$_state_machine__37907__auto____0 = (function (){
var statearr_39461 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39461[(0)] = cljs$core$async$mix_$_state_machine__37907__auto__);

(statearr_39461[(1)] = (1));

return statearr_39461;
});
var cljs$core$async$mix_$_state_machine__37907__auto____1 = (function (state_39414){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_39414);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e39463){var ex__37910__auto__ = e39463;
var statearr_39465_40813 = state_39414;
(statearr_39465_40813[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_39414[(4)]))){
var statearr_39466_40814 = state_39414;
(statearr_39466_40814[(1)] = cljs.core.first((state_39414[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40815 = state_39414;
state_39414 = G__40815;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__37907__auto__ = function(state_39414){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__37907__auto____1.call(this,state_39414);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__37907__auto____0;
cljs$core$async$mix_$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__37907__auto____1;
return cljs$core$async$mix_$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_39467 = f__38027__auto__();
(statearr_39467[(6)] = c__38026__auto___40775);

return statearr_39467;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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

var cljs$core$async$Pub$sub_STAR_$dyn_40816 = (function (p,v,ch,close_QMARK_){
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
return cljs$core$async$Pub$sub_STAR_$dyn_40816(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_40817 = (function (p,v,ch){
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
return cljs$core$async$Pub$unsub_STAR_$dyn_40817(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_40818 = (function() {
var G__40819 = null;
var G__40819__1 = (function (p){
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
var G__40819__2 = (function (p,v){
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
G__40819 = function(p,v){
switch(arguments.length){
case 1:
return G__40819__1.call(this,p);
case 2:
return G__40819__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__40819.cljs$core$IFn$_invoke$arity$1 = G__40819__1;
G__40819.cljs$core$IFn$_invoke$arity$2 = G__40819__2;
return G__40819;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__39474 = arguments.length;
switch (G__39474) {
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
return cljs$core$async$Pub$unsub_all_STAR_$dyn_40818(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_40818(p,v);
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
cljs.core.async.t_cljs$core$async39488 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta39489){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta39489 = meta39489;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39490,meta39489__$1){
var self__ = this;
var _39490__$1 = this;
return (new cljs.core.async.t_cljs$core$async39488(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta39489__$1));
}));

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39490){
var self__ = this;
var _39490__$1 = this;
return self__.meta39489;
}));

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null, topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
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

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async39488.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async39488.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta39489","meta39489",-983042424,null)], null);
}));

(cljs.core.async.t_cljs$core$async39488.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39488.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39488");

(cljs.core.async.t_cljs$core$async39488.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39488");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39488.
 */
cljs.core.async.__GT_t_cljs$core$async39488 = (function cljs$core$async$__GT_t_cljs$core$async39488(ch,topic_fn,buf_fn,mults,ensure_mult,meta39489){
return (new cljs.core.async.t_cljs$core$async39488(ch,topic_fn,buf_fn,mults,ensure_mult,meta39489));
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
var G__39483 = arguments.length;
switch (G__39483) {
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
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__39480_SHARP_){
if(cljs.core.truth_((p1__39480_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__39480_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__39480_SHARP_.call(null, topic)))){
return p1__39480_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__39480_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null, topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async39488(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__38026__auto___40886 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_39597){
var state_val_39598 = (state_39597[(1)]);
if((state_val_39598 === (7))){
var inst_39590 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
var statearr_39599_40887 = state_39597__$1;
(statearr_39599_40887[(2)] = inst_39590);

(statearr_39599_40887[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (20))){
var state_39597__$1 = state_39597;
var statearr_39600_40892 = state_39597__$1;
(statearr_39600_40892[(2)] = null);

(statearr_39600_40892[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (1))){
var state_39597__$1 = state_39597;
var statearr_39601_40896 = state_39597__$1;
(statearr_39601_40896[(2)] = null);

(statearr_39601_40896[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (24))){
var inst_39573 = (state_39597[(7)]);
var inst_39582 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_39573);
var state_39597__$1 = state_39597;
var statearr_39602_40897 = state_39597__$1;
(statearr_39602_40897[(2)] = inst_39582);

(statearr_39602_40897[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (4))){
var inst_39515 = (state_39597[(8)]);
var inst_39515__$1 = (state_39597[(2)]);
var inst_39516 = (inst_39515__$1 == null);
var state_39597__$1 = (function (){var statearr_39603 = state_39597;
(statearr_39603[(8)] = inst_39515__$1);

return statearr_39603;
})();
if(cljs.core.truth_(inst_39516)){
var statearr_39605_40903 = state_39597__$1;
(statearr_39605_40903[(1)] = (5));

} else {
var statearr_39609_40905 = state_39597__$1;
(statearr_39609_40905[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (15))){
var inst_39567 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
var statearr_39610_40911 = state_39597__$1;
(statearr_39610_40911[(2)] = inst_39567);

(statearr_39610_40911[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (21))){
var inst_39587 = (state_39597[(2)]);
var state_39597__$1 = (function (){var statearr_39611 = state_39597;
(statearr_39611[(9)] = inst_39587);

return statearr_39611;
})();
var statearr_39612_40915 = state_39597__$1;
(statearr_39612_40915[(2)] = null);

(statearr_39612_40915[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (13))){
var inst_39546 = (state_39597[(10)]);
var inst_39548 = cljs.core.chunked_seq_QMARK_(inst_39546);
var state_39597__$1 = state_39597;
if(inst_39548){
var statearr_39613_40916 = state_39597__$1;
(statearr_39613_40916[(1)] = (16));

} else {
var statearr_39614_40921 = state_39597__$1;
(statearr_39614_40921[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (22))){
var inst_39579 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
if(cljs.core.truth_(inst_39579)){
var statearr_39615_40926 = state_39597__$1;
(statearr_39615_40926[(1)] = (23));

} else {
var statearr_39616_40927 = state_39597__$1;
(statearr_39616_40927[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (6))){
var inst_39515 = (state_39597[(8)]);
var inst_39573 = (state_39597[(7)]);
var inst_39575 = (state_39597[(11)]);
var inst_39573__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_39515) : topic_fn.call(null, inst_39515));
var inst_39574 = cljs.core.deref(mults);
var inst_39575__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_39574,inst_39573__$1);
var state_39597__$1 = (function (){var statearr_39617 = state_39597;
(statearr_39617[(7)] = inst_39573__$1);

(statearr_39617[(11)] = inst_39575__$1);

return statearr_39617;
})();
if(cljs.core.truth_(inst_39575__$1)){
var statearr_39618_40929 = state_39597__$1;
(statearr_39618_40929[(1)] = (19));

} else {
var statearr_39619_40930 = state_39597__$1;
(statearr_39619_40930[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (25))){
var inst_39584 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
var statearr_39620_40935 = state_39597__$1;
(statearr_39620_40935[(2)] = inst_39584);

(statearr_39620_40935[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (17))){
var inst_39546 = (state_39597[(10)]);
var inst_39558 = cljs.core.first(inst_39546);
var inst_39559 = cljs.core.async.muxch_STAR_(inst_39558);
var inst_39560 = cljs.core.async.close_BANG_(inst_39559);
var inst_39561 = cljs.core.next(inst_39546);
var inst_39525 = inst_39561;
var inst_39526 = null;
var inst_39527 = (0);
var inst_39528 = (0);
var state_39597__$1 = (function (){var statearr_39625 = state_39597;
(statearr_39625[(12)] = inst_39525);

(statearr_39625[(13)] = inst_39560);

(statearr_39625[(14)] = inst_39527);

(statearr_39625[(15)] = inst_39528);

(statearr_39625[(16)] = inst_39526);

return statearr_39625;
})();
var statearr_39626_40936 = state_39597__$1;
(statearr_39626_40936[(2)] = null);

(statearr_39626_40936[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (3))){
var inst_39592 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39597__$1,inst_39592);
} else {
if((state_val_39598 === (12))){
var inst_39569 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
var statearr_39629_40937 = state_39597__$1;
(statearr_39629_40937[(2)] = inst_39569);

(statearr_39629_40937[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (2))){
var state_39597__$1 = state_39597;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39597__$1,(4),ch);
} else {
if((state_val_39598 === (23))){
var state_39597__$1 = state_39597;
var statearr_39631_40938 = state_39597__$1;
(statearr_39631_40938[(2)] = null);

(statearr_39631_40938[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (19))){
var inst_39515 = (state_39597[(8)]);
var inst_39575 = (state_39597[(11)]);
var inst_39577 = cljs.core.async.muxch_STAR_(inst_39575);
var state_39597__$1 = state_39597;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39597__$1,(22),inst_39577,inst_39515);
} else {
if((state_val_39598 === (11))){
var inst_39546 = (state_39597[(10)]);
var inst_39525 = (state_39597[(12)]);
var inst_39546__$1 = cljs.core.seq(inst_39525);
var state_39597__$1 = (function (){var statearr_39633 = state_39597;
(statearr_39633[(10)] = inst_39546__$1);

return statearr_39633;
})();
if(inst_39546__$1){
var statearr_39634_40940 = state_39597__$1;
(statearr_39634_40940[(1)] = (13));

} else {
var statearr_39635_40941 = state_39597__$1;
(statearr_39635_40941[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (9))){
var inst_39571 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
var statearr_39636_40942 = state_39597__$1;
(statearr_39636_40942[(2)] = inst_39571);

(statearr_39636_40942[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (5))){
var inst_39522 = cljs.core.deref(mults);
var inst_39523 = cljs.core.vals(inst_39522);
var inst_39524 = cljs.core.seq(inst_39523);
var inst_39525 = inst_39524;
var inst_39526 = null;
var inst_39527 = (0);
var inst_39528 = (0);
var state_39597__$1 = (function (){var statearr_39637 = state_39597;
(statearr_39637[(12)] = inst_39525);

(statearr_39637[(14)] = inst_39527);

(statearr_39637[(15)] = inst_39528);

(statearr_39637[(16)] = inst_39526);

return statearr_39637;
})();
var statearr_39638_40944 = state_39597__$1;
(statearr_39638_40944[(2)] = null);

(statearr_39638_40944[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (14))){
var state_39597__$1 = state_39597;
var statearr_39642_40945 = state_39597__$1;
(statearr_39642_40945[(2)] = null);

(statearr_39642_40945[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (16))){
var inst_39546 = (state_39597[(10)]);
var inst_39553 = cljs.core.chunk_first(inst_39546);
var inst_39554 = cljs.core.chunk_rest(inst_39546);
var inst_39555 = cljs.core.count(inst_39553);
var inst_39525 = inst_39554;
var inst_39526 = inst_39553;
var inst_39527 = inst_39555;
var inst_39528 = (0);
var state_39597__$1 = (function (){var statearr_39643 = state_39597;
(statearr_39643[(12)] = inst_39525);

(statearr_39643[(14)] = inst_39527);

(statearr_39643[(15)] = inst_39528);

(statearr_39643[(16)] = inst_39526);

return statearr_39643;
})();
var statearr_39645_40947 = state_39597__$1;
(statearr_39645_40947[(2)] = null);

(statearr_39645_40947[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (10))){
var inst_39525 = (state_39597[(12)]);
var inst_39527 = (state_39597[(14)]);
var inst_39528 = (state_39597[(15)]);
var inst_39526 = (state_39597[(16)]);
var inst_39533 = cljs.core._nth(inst_39526,inst_39528);
var inst_39538 = cljs.core.async.muxch_STAR_(inst_39533);
var inst_39539 = cljs.core.async.close_BANG_(inst_39538);
var inst_39543 = (inst_39528 + (1));
var tmp39639 = inst_39525;
var tmp39640 = inst_39527;
var tmp39641 = inst_39526;
var inst_39525__$1 = tmp39639;
var inst_39526__$1 = tmp39641;
var inst_39527__$1 = tmp39640;
var inst_39528__$1 = inst_39543;
var state_39597__$1 = (function (){var statearr_39647 = state_39597;
(statearr_39647[(12)] = inst_39525__$1);

(statearr_39647[(14)] = inst_39527__$1);

(statearr_39647[(17)] = inst_39539);

(statearr_39647[(15)] = inst_39528__$1);

(statearr_39647[(16)] = inst_39526__$1);

return statearr_39647;
})();
var statearr_39648_40951 = state_39597__$1;
(statearr_39648_40951[(2)] = null);

(statearr_39648_40951[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (18))){
var inst_39564 = (state_39597[(2)]);
var state_39597__$1 = state_39597;
var statearr_39650_40956 = state_39597__$1;
(statearr_39650_40956[(2)] = inst_39564);

(statearr_39650_40956[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39598 === (8))){
var inst_39527 = (state_39597[(14)]);
var inst_39528 = (state_39597[(15)]);
var inst_39530 = (inst_39528 < inst_39527);
var inst_39531 = inst_39530;
var state_39597__$1 = state_39597;
if(cljs.core.truth_(inst_39531)){
var statearr_39652_40957 = state_39597__$1;
(statearr_39652_40957[(1)] = (10));

} else {
var statearr_39653_40958 = state_39597__$1;
(statearr_39653_40958[(1)] = (11));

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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_39657 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39657[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_39657[(1)] = (1));

return statearr_39657;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_39597){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_39597);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e39658){var ex__37910__auto__ = e39658;
var statearr_39659_40960 = state_39597;
(statearr_39659_40960[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_39597[(4)]))){
var statearr_39660_40961 = state_39597;
(statearr_39660_40961[(1)] = cljs.core.first((state_39597[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__40962 = state_39597;
state_39597 = G__40962;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_39597){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_39597);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_39661 = f__38027__auto__();
(statearr_39661[(6)] = c__38026__auto___40886);

return statearr_39661;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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
var G__39663 = arguments.length;
switch (G__39663) {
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
var G__39665 = arguments.length;
switch (G__39665) {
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
var G__39672 = arguments.length;
switch (G__39672) {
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
var c__38026__auto___40972 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_39722){
var state_val_39723 = (state_39722[(1)]);
if((state_val_39723 === (7))){
var state_39722__$1 = state_39722;
var statearr_39724_40973 = state_39722__$1;
(statearr_39724_40973[(2)] = null);

(statearr_39724_40973[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (1))){
var state_39722__$1 = state_39722;
var statearr_39725_40975 = state_39722__$1;
(statearr_39725_40975[(2)] = null);

(statearr_39725_40975[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (4))){
var inst_39679 = (state_39722[(7)]);
var inst_39680 = (state_39722[(8)]);
var inst_39682 = (inst_39680 < inst_39679);
var state_39722__$1 = state_39722;
if(cljs.core.truth_(inst_39682)){
var statearr_39726_40976 = state_39722__$1;
(statearr_39726_40976[(1)] = (6));

} else {
var statearr_39727_40977 = state_39722__$1;
(statearr_39727_40977[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (15))){
var inst_39708 = (state_39722[(9)]);
var inst_39713 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_39708);
var state_39722__$1 = state_39722;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39722__$1,(17),out,inst_39713);
} else {
if((state_val_39723 === (13))){
var inst_39708 = (state_39722[(9)]);
var inst_39708__$1 = (state_39722[(2)]);
var inst_39709 = cljs.core.some(cljs.core.nil_QMARK_,inst_39708__$1);
var state_39722__$1 = (function (){var statearr_39728 = state_39722;
(statearr_39728[(9)] = inst_39708__$1);

return statearr_39728;
})();
if(cljs.core.truth_(inst_39709)){
var statearr_39729_40982 = state_39722__$1;
(statearr_39729_40982[(1)] = (14));

} else {
var statearr_39730_40983 = state_39722__$1;
(statearr_39730_40983[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (6))){
var state_39722__$1 = state_39722;
var statearr_39731_40988 = state_39722__$1;
(statearr_39731_40988[(2)] = null);

(statearr_39731_40988[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (17))){
var inst_39715 = (state_39722[(2)]);
var state_39722__$1 = (function (){var statearr_39733 = state_39722;
(statearr_39733[(10)] = inst_39715);

return statearr_39733;
})();
var statearr_39738_40989 = state_39722__$1;
(statearr_39738_40989[(2)] = null);

(statearr_39738_40989[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (3))){
var inst_39720 = (state_39722[(2)]);
var state_39722__$1 = state_39722;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39722__$1,inst_39720);
} else {
if((state_val_39723 === (12))){
var _ = (function (){var statearr_39743 = state_39722;
(statearr_39743[(4)] = cljs.core.rest((state_39722[(4)])));

return statearr_39743;
})();
var state_39722__$1 = state_39722;
var ex39732 = (state_39722__$1[(2)]);
var statearr_39744_40994 = state_39722__$1;
(statearr_39744_40994[(5)] = ex39732);


if((ex39732 instanceof Object)){
var statearr_39745_40995 = state_39722__$1;
(statearr_39745_40995[(1)] = (11));

(statearr_39745_40995[(5)] = null);

} else {
throw ex39732;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (2))){
var inst_39677 = cljs.core.reset_BANG_(dctr,cnt);
var inst_39679 = cnt;
var inst_39680 = (0);
var state_39722__$1 = (function (){var statearr_39751 = state_39722;
(statearr_39751[(7)] = inst_39679);

(statearr_39751[(11)] = inst_39677);

(statearr_39751[(8)] = inst_39680);

return statearr_39751;
})();
var statearr_39752_41000 = state_39722__$1;
(statearr_39752_41000[(2)] = null);

(statearr_39752_41000[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (11))){
var inst_39687 = (state_39722[(2)]);
var inst_39688 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_39722__$1 = (function (){var statearr_39753 = state_39722;
(statearr_39753[(12)] = inst_39687);

return statearr_39753;
})();
var statearr_39754_41001 = state_39722__$1;
(statearr_39754_41001[(2)] = inst_39688);

(statearr_39754_41001[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (9))){
var inst_39680 = (state_39722[(8)]);
var _ = (function (){var statearr_39755 = state_39722;
(statearr_39755[(4)] = cljs.core.cons((12),(state_39722[(4)])));

return statearr_39755;
})();
var inst_39694 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_39680) : chs__$1.call(null, inst_39680));
var inst_39695 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_39680) : done.call(null, inst_39680));
var inst_39696 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_39694,inst_39695);
var ___$1 = (function (){var statearr_39756 = state_39722;
(statearr_39756[(4)] = cljs.core.rest((state_39722[(4)])));

return statearr_39756;
})();
var state_39722__$1 = state_39722;
var statearr_39757_41002 = state_39722__$1;
(statearr_39757_41002[(2)] = inst_39696);

(statearr_39757_41002[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (5))){
var inst_39706 = (state_39722[(2)]);
var state_39722__$1 = (function (){var statearr_39758 = state_39722;
(statearr_39758[(13)] = inst_39706);

return statearr_39758;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39722__$1,(13),dchan);
} else {
if((state_val_39723 === (14))){
var inst_39711 = cljs.core.async.close_BANG_(out);
var state_39722__$1 = state_39722;
var statearr_39759_41003 = state_39722__$1;
(statearr_39759_41003[(2)] = inst_39711);

(statearr_39759_41003[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (16))){
var inst_39718 = (state_39722[(2)]);
var state_39722__$1 = state_39722;
var statearr_39760_41004 = state_39722__$1;
(statearr_39760_41004[(2)] = inst_39718);

(statearr_39760_41004[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (10))){
var inst_39680 = (state_39722[(8)]);
var inst_39699 = (state_39722[(2)]);
var inst_39700 = (inst_39680 + (1));
var inst_39680__$1 = inst_39700;
var state_39722__$1 = (function (){var statearr_39761 = state_39722;
(statearr_39761[(14)] = inst_39699);

(statearr_39761[(8)] = inst_39680__$1);

return statearr_39761;
})();
var statearr_39762_41009 = state_39722__$1;
(statearr_39762_41009[(2)] = null);

(statearr_39762_41009[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39723 === (8))){
var inst_39704 = (state_39722[(2)]);
var state_39722__$1 = state_39722;
var statearr_39763_41013 = state_39722__$1;
(statearr_39763_41013[(2)] = inst_39704);

(statearr_39763_41013[(1)] = (5));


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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_39764 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39764[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_39764[(1)] = (1));

return statearr_39764;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_39722){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_39722);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e39765){var ex__37910__auto__ = e39765;
var statearr_39766_41014 = state_39722;
(statearr_39766_41014[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_39722[(4)]))){
var statearr_39767_41016 = state_39722;
(statearr_39767_41016[(1)] = cljs.core.first((state_39722[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41017 = state_39722;
state_39722 = G__41017;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_39722){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_39722);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_39768 = f__38027__auto__();
(statearr_39768[(6)] = c__38026__auto___40972);

return statearr_39768;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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
var G__39771 = arguments.length;
switch (G__39771) {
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
var c__38026__auto___41023 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_39804){
var state_val_39805 = (state_39804[(1)]);
if((state_val_39805 === (7))){
var inst_39783 = (state_39804[(7)]);
var inst_39782 = (state_39804[(8)]);
var inst_39782__$1 = (state_39804[(2)]);
var inst_39783__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39782__$1,(0),null);
var inst_39784 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_39782__$1,(1),null);
var inst_39785 = (inst_39783__$1 == null);
var state_39804__$1 = (function (){var statearr_39806 = state_39804;
(statearr_39806[(9)] = inst_39784);

(statearr_39806[(7)] = inst_39783__$1);

(statearr_39806[(8)] = inst_39782__$1);

return statearr_39806;
})();
if(cljs.core.truth_(inst_39785)){
var statearr_39807_41024 = state_39804__$1;
(statearr_39807_41024[(1)] = (8));

} else {
var statearr_39808_41025 = state_39804__$1;
(statearr_39808_41025[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39805 === (1))){
var inst_39772 = cljs.core.vec(chs);
var inst_39773 = inst_39772;
var state_39804__$1 = (function (){var statearr_39809 = state_39804;
(statearr_39809[(10)] = inst_39773);

return statearr_39809;
})();
var statearr_39810_41027 = state_39804__$1;
(statearr_39810_41027[(2)] = null);

(statearr_39810_41027[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39805 === (4))){
var inst_39773 = (state_39804[(10)]);
var state_39804__$1 = state_39804;
return cljs.core.async.ioc_alts_BANG_(state_39804__$1,(7),inst_39773);
} else {
if((state_val_39805 === (6))){
var inst_39799 = (state_39804[(2)]);
var state_39804__$1 = state_39804;
var statearr_39811_41032 = state_39804__$1;
(statearr_39811_41032[(2)] = inst_39799);

(statearr_39811_41032[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39805 === (3))){
var inst_39801 = (state_39804[(2)]);
var state_39804__$1 = state_39804;
return cljs.core.async.impl.ioc_helpers.return_chan(state_39804__$1,inst_39801);
} else {
if((state_val_39805 === (2))){
var inst_39773 = (state_39804[(10)]);
var inst_39775 = cljs.core.count(inst_39773);
var inst_39776 = (inst_39775 > (0));
var state_39804__$1 = state_39804;
if(cljs.core.truth_(inst_39776)){
var statearr_39816_41033 = state_39804__$1;
(statearr_39816_41033[(1)] = (4));

} else {
var statearr_39817_41034 = state_39804__$1;
(statearr_39817_41034[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39805 === (11))){
var inst_39773 = (state_39804[(10)]);
var inst_39792 = (state_39804[(2)]);
var tmp39815 = inst_39773;
var inst_39773__$1 = tmp39815;
var state_39804__$1 = (function (){var statearr_39818 = state_39804;
(statearr_39818[(11)] = inst_39792);

(statearr_39818[(10)] = inst_39773__$1);

return statearr_39818;
})();
var statearr_39819_41041 = state_39804__$1;
(statearr_39819_41041[(2)] = null);

(statearr_39819_41041[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39805 === (9))){
var inst_39783 = (state_39804[(7)]);
var state_39804__$1 = state_39804;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39804__$1,(11),out,inst_39783);
} else {
if((state_val_39805 === (5))){
var inst_39797 = cljs.core.async.close_BANG_(out);
var state_39804__$1 = state_39804;
var statearr_39821_41044 = state_39804__$1;
(statearr_39821_41044[(2)] = inst_39797);

(statearr_39821_41044[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39805 === (10))){
var inst_39795 = (state_39804[(2)]);
var state_39804__$1 = state_39804;
var statearr_39825_41045 = state_39804__$1;
(statearr_39825_41045[(2)] = inst_39795);

(statearr_39825_41045[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39805 === (8))){
var inst_39784 = (state_39804[(9)]);
var inst_39773 = (state_39804[(10)]);
var inst_39783 = (state_39804[(7)]);
var inst_39782 = (state_39804[(8)]);
var inst_39787 = (function (){var cs = inst_39773;
var vec__39778 = inst_39782;
var v = inst_39783;
var c = inst_39784;
return (function (p1__39769_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__39769_SHARP_);
});
})();
var inst_39788 = cljs.core.filterv(inst_39787,inst_39773);
var inst_39773__$1 = inst_39788;
var state_39804__$1 = (function (){var statearr_39826 = state_39804;
(statearr_39826[(10)] = inst_39773__$1);

return statearr_39826;
})();
var statearr_39827_41047 = state_39804__$1;
(statearr_39827_41047[(2)] = null);

(statearr_39827_41047[(1)] = (2));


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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_39828 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_39828[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_39828[(1)] = (1));

return statearr_39828;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_39804){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_39804);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e39829){var ex__37910__auto__ = e39829;
var statearr_39830_41048 = state_39804;
(statearr_39830_41048[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_39804[(4)]))){
var statearr_39831_41049 = state_39804;
(statearr_39831_41049[(1)] = cljs.core.first((state_39804[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41050 = state_39804;
state_39804 = G__41050;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_39804){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_39804);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_39832 = f__38027__auto__();
(statearr_39832[(6)] = c__38026__auto___41023);

return statearr_39832;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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
var G__39834 = arguments.length;
switch (G__39834) {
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
var c__38026__auto___41057 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_39872){
var state_val_39873 = (state_39872[(1)]);
if((state_val_39873 === (7))){
var inst_39840 = (state_39872[(7)]);
var inst_39840__$1 = (state_39872[(2)]);
var inst_39849 = (inst_39840__$1 == null);
var inst_39850 = cljs.core.not(inst_39849);
var state_39872__$1 = (function (){var statearr_39894 = state_39872;
(statearr_39894[(7)] = inst_39840__$1);

return statearr_39894;
})();
if(inst_39850){
var statearr_39901_41062 = state_39872__$1;
(statearr_39901_41062[(1)] = (8));

} else {
var statearr_39902_41063 = state_39872__$1;
(statearr_39902_41063[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (1))){
var inst_39835 = (0);
var state_39872__$1 = (function (){var statearr_39905 = state_39872;
(statearr_39905[(8)] = inst_39835);

return statearr_39905;
})();
var statearr_39906_41067 = state_39872__$1;
(statearr_39906_41067[(2)] = null);

(statearr_39906_41067[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (4))){
var state_39872__$1 = state_39872;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_39872__$1,(7),ch);
} else {
if((state_val_39873 === (6))){
var inst_39867 = (state_39872[(2)]);
var state_39872__$1 = state_39872;
var statearr_39908_41068 = state_39872__$1;
(statearr_39908_41068[(2)] = inst_39867);

(statearr_39908_41068[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (3))){
var inst_39869 = (state_39872[(2)]);
var inst_39870 = cljs.core.async.close_BANG_(out);
var state_39872__$1 = (function (){var statearr_39912 = state_39872;
(statearr_39912[(9)] = inst_39869);

return statearr_39912;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_39872__$1,inst_39870);
} else {
if((state_val_39873 === (2))){
var inst_39835 = (state_39872[(8)]);
var inst_39837 = (inst_39835 < n);
var state_39872__$1 = state_39872;
if(cljs.core.truth_(inst_39837)){
var statearr_39913_41070 = state_39872__$1;
(statearr_39913_41070[(1)] = (4));

} else {
var statearr_39914_41071 = state_39872__$1;
(statearr_39914_41071[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (11))){
var inst_39835 = (state_39872[(8)]);
var inst_39853 = (state_39872[(2)]);
var inst_39860 = (inst_39835 + (1));
var inst_39835__$1 = inst_39860;
var state_39872__$1 = (function (){var statearr_39915 = state_39872;
(statearr_39915[(10)] = inst_39853);

(statearr_39915[(8)] = inst_39835__$1);

return statearr_39915;
})();
var statearr_39916_41072 = state_39872__$1;
(statearr_39916_41072[(2)] = null);

(statearr_39916_41072[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (9))){
var state_39872__$1 = state_39872;
var statearr_39917_41079 = state_39872__$1;
(statearr_39917_41079[(2)] = null);

(statearr_39917_41079[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (5))){
var state_39872__$1 = state_39872;
var statearr_39918_41080 = state_39872__$1;
(statearr_39918_41080[(2)] = null);

(statearr_39918_41080[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (10))){
var inst_39864 = (state_39872[(2)]);
var state_39872__$1 = state_39872;
var statearr_39919_41081 = state_39872__$1;
(statearr_39919_41081[(2)] = inst_39864);

(statearr_39919_41081[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_39873 === (8))){
var inst_39840 = (state_39872[(7)]);
var state_39872__$1 = state_39872;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_39872__$1,(11),out,inst_39840);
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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_39920 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_39920[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_39920[(1)] = (1));

return statearr_39920;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_39872){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_39872);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e39921){var ex__37910__auto__ = e39921;
var statearr_39922_41082 = state_39872;
(statearr_39922_41082[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_39872[(4)]))){
var statearr_39926_41083 = state_39872;
(statearr_39926_41083[(1)] = cljs.core.first((state_39872[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41084 = state_39872;
state_39872 = G__41084;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_39872){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_39872);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_39935 = f__38027__auto__();
(statearr_39935[(6)] = c__38026__auto___41057);

return statearr_39935;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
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
cljs.core.async.t_cljs$core$async39948 = (function (f,ch,meta39938,_,fn1,meta39949){
this.f = f;
this.ch = ch;
this.meta39938 = meta39938;
this._ = _;
this.fn1 = fn1;
this.meta39949 = meta39949;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39948.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39950,meta39949__$1){
var self__ = this;
var _39950__$1 = this;
return (new cljs.core.async.t_cljs$core$async39948(self__.f,self__.ch,self__.meta39938,self__._,self__.fn1,meta39949__$1));
}));

(cljs.core.async.t_cljs$core$async39948.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39950){
var self__ = this;
var _39950__$1 = this;
return self__.meta39949;
}));

(cljs.core.async.t_cljs$core$async39948.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39948.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async39948.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async39948.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__39936_SHARP_){
var G__39954 = (((p1__39936_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__39936_SHARP_) : self__.f.call(null, p1__39936_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__39954) : f1.call(null, G__39954));
});
}));

(cljs.core.async.t_cljs$core$async39948.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta39938","meta39938",1864513665,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async39937","cljs.core.async/t_cljs$core$async39937",-145896152,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta39949","meta39949",503320049,null)], null);
}));

(cljs.core.async.t_cljs$core$async39948.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39948.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39948");

(cljs.core.async.t_cljs$core$async39948.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39948");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39948.
 */
cljs.core.async.__GT_t_cljs$core$async39948 = (function cljs$core$async$__GT_t_cljs$core$async39948(f,ch,meta39938,_,fn1,meta39949){
return (new cljs.core.async.t_cljs$core$async39948(f,ch,meta39938,_,fn1,meta39949));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39937 = (function (f,ch,meta39938){
this.f = f;
this.ch = ch;
this.meta39938 = meta39938;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_39939,meta39938__$1){
var self__ = this;
var _39939__$1 = this;
return (new cljs.core.async.t_cljs$core$async39937(self__.f,self__.ch,meta39938__$1));
}));

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_39939){
var self__ = this;
var _39939__$1 = this;
return self__.meta39938;
}));

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async39948(self__.f,self__.ch,self__.meta39938,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__39988 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__39988) : self__.f.call(null, G__39988));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39937.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async39937.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta39938","meta39938",1864513665,null)], null);
}));

(cljs.core.async.t_cljs$core$async39937.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39937.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39937");

(cljs.core.async.t_cljs$core$async39937.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39937");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39937.
 */
cljs.core.async.__GT_t_cljs$core$async39937 = (function cljs$core$async$__GT_t_cljs$core$async39937(f,ch,meta39938){
return (new cljs.core.async.t_cljs$core$async39937(f,ch,meta39938));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async39937(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async39998 = (function (f,ch,meta39999){
this.f = f;
this.ch = ch;
this.meta39999 = meta39999;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_40000,meta39999__$1){
var self__ = this;
var _40000__$1 = this;
return (new cljs.core.async.t_cljs$core$async39998(self__.f,self__.ch,meta39999__$1));
}));

(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_40000){
var self__ = this;
var _40000__$1 = this;
return self__.meta39999;
}));

(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async39998.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null, val)),fn1);
}));

(cljs.core.async.t_cljs$core$async39998.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta39999","meta39999",-1625872559,null)], null);
}));

(cljs.core.async.t_cljs$core$async39998.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async39998.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async39998");

(cljs.core.async.t_cljs$core$async39998.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async39998");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async39998.
 */
cljs.core.async.__GT_t_cljs$core$async39998 = (function cljs$core$async$__GT_t_cljs$core$async39998(f,ch,meta39999){
return (new cljs.core.async.t_cljs$core$async39998(f,ch,meta39999));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async39998(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async40014 = (function (p,ch,meta40015){
this.p = p;
this.ch = ch;
this.meta40015 = meta40015;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_40016,meta40015__$1){
var self__ = this;
var _40016__$1 = this;
return (new cljs.core.async.t_cljs$core$async40014(self__.p,self__.ch,meta40015__$1));
}));

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_40016){
var self__ = this;
var _40016__$1 = this;
return self__.meta40015;
}));

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async40014.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null, val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async40014.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta40015","meta40015",-621961643,null)], null);
}));

(cljs.core.async.t_cljs$core$async40014.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async40014.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async40014");

(cljs.core.async.t_cljs$core$async40014.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async40014");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async40014.
 */
cljs.core.async.__GT_t_cljs$core$async40014 = (function cljs$core$async$__GT_t_cljs$core$async40014(p,ch,meta40015){
return (new cljs.core.async.t_cljs$core$async40014(p,ch,meta40015));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async40014(p,ch,cljs.core.PersistentArrayMap.EMPTY));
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
var G__40020 = arguments.length;
switch (G__40020) {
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
var c__38026__auto___41104 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_40043){
var state_val_40044 = (state_40043[(1)]);
if((state_val_40044 === (7))){
var inst_40037 = (state_40043[(2)]);
var state_40043__$1 = state_40043;
var statearr_40046_41107 = state_40043__$1;
(statearr_40046_41107[(2)] = inst_40037);

(statearr_40046_41107[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (1))){
var state_40043__$1 = state_40043;
var statearr_40047_41113 = state_40043__$1;
(statearr_40047_41113[(2)] = null);

(statearr_40047_41113[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (4))){
var inst_40023 = (state_40043[(7)]);
var inst_40023__$1 = (state_40043[(2)]);
var inst_40024 = (inst_40023__$1 == null);
var state_40043__$1 = (function (){var statearr_40048 = state_40043;
(statearr_40048[(7)] = inst_40023__$1);

return statearr_40048;
})();
if(cljs.core.truth_(inst_40024)){
var statearr_40049_41114 = state_40043__$1;
(statearr_40049_41114[(1)] = (5));

} else {
var statearr_40050_41115 = state_40043__$1;
(statearr_40050_41115[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (6))){
var inst_40023 = (state_40043[(7)]);
var inst_40028 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_40023) : p.call(null, inst_40023));
var state_40043__$1 = state_40043;
if(cljs.core.truth_(inst_40028)){
var statearr_40051_41116 = state_40043__$1;
(statearr_40051_41116[(1)] = (8));

} else {
var statearr_40052_41117 = state_40043__$1;
(statearr_40052_41117[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (3))){
var inst_40039 = (state_40043[(2)]);
var state_40043__$1 = state_40043;
return cljs.core.async.impl.ioc_helpers.return_chan(state_40043__$1,inst_40039);
} else {
if((state_val_40044 === (2))){
var state_40043__$1 = state_40043;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40043__$1,(4),ch);
} else {
if((state_val_40044 === (11))){
var inst_40031 = (state_40043[(2)]);
var state_40043__$1 = state_40043;
var statearr_40062_41118 = state_40043__$1;
(statearr_40062_41118[(2)] = inst_40031);

(statearr_40062_41118[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (9))){
var state_40043__$1 = state_40043;
var statearr_40064_41119 = state_40043__$1;
(statearr_40064_41119[(2)] = null);

(statearr_40064_41119[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (5))){
var inst_40026 = cljs.core.async.close_BANG_(out);
var state_40043__$1 = state_40043;
var statearr_40065_41120 = state_40043__$1;
(statearr_40065_41120[(2)] = inst_40026);

(statearr_40065_41120[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (10))){
var inst_40034 = (state_40043[(2)]);
var state_40043__$1 = (function (){var statearr_40066 = state_40043;
(statearr_40066[(8)] = inst_40034);

return statearr_40066;
})();
var statearr_40067_41122 = state_40043__$1;
(statearr_40067_41122[(2)] = null);

(statearr_40067_41122[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40044 === (8))){
var inst_40023 = (state_40043[(7)]);
var state_40043__$1 = state_40043;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40043__$1,(11),out,inst_40023);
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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_40068 = [null,null,null,null,null,null,null,null,null];
(statearr_40068[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_40068[(1)] = (1));

return statearr_40068;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_40043){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_40043);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e40071){var ex__37910__auto__ = e40071;
var statearr_40072_41127 = state_40043;
(statearr_40072_41127[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_40043[(4)]))){
var statearr_40073_41128 = state_40043;
(statearr_40073_41128[(1)] = cljs.core.first((state_40043[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41130 = state_40043;
state_40043 = G__41130;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_40043){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_40043);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_40076 = f__38027__auto__();
(statearr_40076[(6)] = c__38026__auto___41104);

return statearr_40076;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__40078 = arguments.length;
switch (G__40078) {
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
var c__38026__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_40169){
var state_val_40170 = (state_40169[(1)]);
if((state_val_40170 === (7))){
var inst_40165 = (state_40169[(2)]);
var state_40169__$1 = state_40169;
var statearr_40171_41134 = state_40169__$1;
(statearr_40171_41134[(2)] = inst_40165);

(statearr_40171_41134[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (20))){
var inst_40134 = (state_40169[(7)]);
var inst_40146 = (state_40169[(2)]);
var inst_40147 = cljs.core.next(inst_40134);
var inst_40100 = inst_40147;
var inst_40101 = null;
var inst_40102 = (0);
var inst_40103 = (0);
var state_40169__$1 = (function (){var statearr_40174 = state_40169;
(statearr_40174[(8)] = inst_40100);

(statearr_40174[(9)] = inst_40101);

(statearr_40174[(10)] = inst_40146);

(statearr_40174[(11)] = inst_40102);

(statearr_40174[(12)] = inst_40103);

return statearr_40174;
})();
var statearr_40175_41136 = state_40169__$1;
(statearr_40175_41136[(2)] = null);

(statearr_40175_41136[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (1))){
var state_40169__$1 = state_40169;
var statearr_40179_41137 = state_40169__$1;
(statearr_40179_41137[(2)] = null);

(statearr_40179_41137[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (4))){
var inst_40088 = (state_40169[(13)]);
var inst_40088__$1 = (state_40169[(2)]);
var inst_40089 = (inst_40088__$1 == null);
var state_40169__$1 = (function (){var statearr_40182 = state_40169;
(statearr_40182[(13)] = inst_40088__$1);

return statearr_40182;
})();
if(cljs.core.truth_(inst_40089)){
var statearr_40183_41138 = state_40169__$1;
(statearr_40183_41138[(1)] = (5));

} else {
var statearr_40184_41139 = state_40169__$1;
(statearr_40184_41139[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (15))){
var state_40169__$1 = state_40169;
var statearr_40188_41140 = state_40169__$1;
(statearr_40188_41140[(2)] = null);

(statearr_40188_41140[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (21))){
var state_40169__$1 = state_40169;
var statearr_40190_41144 = state_40169__$1;
(statearr_40190_41144[(2)] = null);

(statearr_40190_41144[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (13))){
var inst_40100 = (state_40169[(8)]);
var inst_40101 = (state_40169[(9)]);
var inst_40102 = (state_40169[(11)]);
var inst_40103 = (state_40169[(12)]);
var inst_40130 = (state_40169[(2)]);
var inst_40131 = (inst_40103 + (1));
var tmp40185 = inst_40100;
var tmp40186 = inst_40101;
var tmp40187 = inst_40102;
var inst_40100__$1 = tmp40185;
var inst_40101__$1 = tmp40186;
var inst_40102__$1 = tmp40187;
var inst_40103__$1 = inst_40131;
var state_40169__$1 = (function (){var statearr_40194 = state_40169;
(statearr_40194[(8)] = inst_40100__$1);

(statearr_40194[(9)] = inst_40101__$1);

(statearr_40194[(14)] = inst_40130);

(statearr_40194[(11)] = inst_40102__$1);

(statearr_40194[(12)] = inst_40103__$1);

return statearr_40194;
})();
var statearr_40195_41146 = state_40169__$1;
(statearr_40195_41146[(2)] = null);

(statearr_40195_41146[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (22))){
var state_40169__$1 = state_40169;
var statearr_40197_41147 = state_40169__$1;
(statearr_40197_41147[(2)] = null);

(statearr_40197_41147[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (6))){
var inst_40088 = (state_40169[(13)]);
var inst_40098 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_40088) : f.call(null, inst_40088));
var inst_40099 = cljs.core.seq(inst_40098);
var inst_40100 = inst_40099;
var inst_40101 = null;
var inst_40102 = (0);
var inst_40103 = (0);
var state_40169__$1 = (function (){var statearr_40198 = state_40169;
(statearr_40198[(8)] = inst_40100);

(statearr_40198[(9)] = inst_40101);

(statearr_40198[(11)] = inst_40102);

(statearr_40198[(12)] = inst_40103);

return statearr_40198;
})();
var statearr_40199_41155 = state_40169__$1;
(statearr_40199_41155[(2)] = null);

(statearr_40199_41155[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (17))){
var inst_40134 = (state_40169[(7)]);
var inst_40138 = cljs.core.chunk_first(inst_40134);
var inst_40139 = cljs.core.chunk_rest(inst_40134);
var inst_40140 = cljs.core.count(inst_40138);
var inst_40100 = inst_40139;
var inst_40101 = inst_40138;
var inst_40102 = inst_40140;
var inst_40103 = (0);
var state_40169__$1 = (function (){var statearr_40200 = state_40169;
(statearr_40200[(8)] = inst_40100);

(statearr_40200[(9)] = inst_40101);

(statearr_40200[(11)] = inst_40102);

(statearr_40200[(12)] = inst_40103);

return statearr_40200;
})();
var statearr_40201_41157 = state_40169__$1;
(statearr_40201_41157[(2)] = null);

(statearr_40201_41157[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (3))){
var inst_40167 = (state_40169[(2)]);
var state_40169__$1 = state_40169;
return cljs.core.async.impl.ioc_helpers.return_chan(state_40169__$1,inst_40167);
} else {
if((state_val_40170 === (12))){
var inst_40155 = (state_40169[(2)]);
var state_40169__$1 = state_40169;
var statearr_40202_41158 = state_40169__$1;
(statearr_40202_41158[(2)] = inst_40155);

(statearr_40202_41158[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (2))){
var state_40169__$1 = state_40169;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40169__$1,(4),in$);
} else {
if((state_val_40170 === (23))){
var inst_40163 = (state_40169[(2)]);
var state_40169__$1 = state_40169;
var statearr_40204_41162 = state_40169__$1;
(statearr_40204_41162[(2)] = inst_40163);

(statearr_40204_41162[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (19))){
var inst_40150 = (state_40169[(2)]);
var state_40169__$1 = state_40169;
var statearr_40205_41163 = state_40169__$1;
(statearr_40205_41163[(2)] = inst_40150);

(statearr_40205_41163[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (11))){
var inst_40100 = (state_40169[(8)]);
var inst_40134 = (state_40169[(7)]);
var inst_40134__$1 = cljs.core.seq(inst_40100);
var state_40169__$1 = (function (){var statearr_40206 = state_40169;
(statearr_40206[(7)] = inst_40134__$1);

return statearr_40206;
})();
if(inst_40134__$1){
var statearr_40207_41164 = state_40169__$1;
(statearr_40207_41164[(1)] = (14));

} else {
var statearr_40208_41165 = state_40169__$1;
(statearr_40208_41165[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (9))){
var inst_40157 = (state_40169[(2)]);
var inst_40158 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_40169__$1 = (function (){var statearr_40210 = state_40169;
(statearr_40210[(15)] = inst_40157);

return statearr_40210;
})();
if(cljs.core.truth_(inst_40158)){
var statearr_40211_41167 = state_40169__$1;
(statearr_40211_41167[(1)] = (21));

} else {
var statearr_40218_41168 = state_40169__$1;
(statearr_40218_41168[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (5))){
var inst_40091 = cljs.core.async.close_BANG_(out);
var state_40169__$1 = state_40169;
var statearr_40219_41169 = state_40169__$1;
(statearr_40219_41169[(2)] = inst_40091);

(statearr_40219_41169[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (14))){
var inst_40134 = (state_40169[(7)]);
var inst_40136 = cljs.core.chunked_seq_QMARK_(inst_40134);
var state_40169__$1 = state_40169;
if(inst_40136){
var statearr_40220_41170 = state_40169__$1;
(statearr_40220_41170[(1)] = (17));

} else {
var statearr_40221_41172 = state_40169__$1;
(statearr_40221_41172[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (16))){
var inst_40153 = (state_40169[(2)]);
var state_40169__$1 = state_40169;
var statearr_40222_41174 = state_40169__$1;
(statearr_40222_41174[(2)] = inst_40153);

(statearr_40222_41174[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40170 === (10))){
var inst_40101 = (state_40169[(9)]);
var inst_40103 = (state_40169[(12)]);
var inst_40128 = cljs.core._nth(inst_40101,inst_40103);
var state_40169__$1 = state_40169;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40169__$1,(13),out,inst_40128);
} else {
if((state_val_40170 === (18))){
var inst_40134 = (state_40169[(7)]);
var inst_40144 = cljs.core.first(inst_40134);
var state_40169__$1 = state_40169;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40169__$1,(20),out,inst_40144);
} else {
if((state_val_40170 === (8))){
var inst_40102 = (state_40169[(11)]);
var inst_40103 = (state_40169[(12)]);
var inst_40125 = (inst_40103 < inst_40102);
var inst_40126 = inst_40125;
var state_40169__$1 = state_40169;
if(cljs.core.truth_(inst_40126)){
var statearr_40224_41181 = state_40169__$1;
(statearr_40224_41181[(1)] = (10));

} else {
var statearr_40225_41182 = state_40169__$1;
(statearr_40225_41182[(1)] = (11));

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
var cljs$core$async$mapcat_STAR__$_state_machine__37907__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__37907__auto____0 = (function (){
var statearr_40226 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_40226[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__37907__auto__);

(statearr_40226[(1)] = (1));

return statearr_40226;
});
var cljs$core$async$mapcat_STAR__$_state_machine__37907__auto____1 = (function (state_40169){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_40169);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e40227){var ex__37910__auto__ = e40227;
var statearr_40228_41183 = state_40169;
(statearr_40228_41183[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_40169[(4)]))){
var statearr_40229_41184 = state_40169;
(statearr_40229_41184[(1)] = cljs.core.first((state_40169[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41185 = state_40169;
state_40169 = G__41185;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__37907__auto__ = function(state_40169){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__37907__auto____1.call(this,state_40169);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__37907__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__37907__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_40230 = f__38027__auto__();
(statearr_40230[(6)] = c__38026__auto__);

return statearr_40230;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));

return c__38026__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__40232 = arguments.length;
switch (G__40232) {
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
var G__40234 = arguments.length;
switch (G__40234) {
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
var G__40238 = arguments.length;
switch (G__40238) {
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
var c__38026__auto___41196 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_40264){
var state_val_40265 = (state_40264[(1)]);
if((state_val_40265 === (7))){
var inst_40259 = (state_40264[(2)]);
var state_40264__$1 = state_40264;
var statearr_40267_41199 = state_40264__$1;
(statearr_40267_41199[(2)] = inst_40259);

(statearr_40267_41199[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40265 === (1))){
var inst_40239 = null;
var state_40264__$1 = (function (){var statearr_40268 = state_40264;
(statearr_40268[(7)] = inst_40239);

return statearr_40268;
})();
var statearr_40269_41200 = state_40264__$1;
(statearr_40269_41200[(2)] = null);

(statearr_40269_41200[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40265 === (4))){
var inst_40244 = (state_40264[(8)]);
var inst_40244__$1 = (state_40264[(2)]);
var inst_40245 = (inst_40244__$1 == null);
var inst_40246 = cljs.core.not(inst_40245);
var state_40264__$1 = (function (){var statearr_40271 = state_40264;
(statearr_40271[(8)] = inst_40244__$1);

return statearr_40271;
})();
if(inst_40246){
var statearr_40272_41201 = state_40264__$1;
(statearr_40272_41201[(1)] = (5));

} else {
var statearr_40273_41202 = state_40264__$1;
(statearr_40273_41202[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40265 === (6))){
var state_40264__$1 = state_40264;
var statearr_40274_41203 = state_40264__$1;
(statearr_40274_41203[(2)] = null);

(statearr_40274_41203[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40265 === (3))){
var inst_40261 = (state_40264[(2)]);
var inst_40262 = cljs.core.async.close_BANG_(out);
var state_40264__$1 = (function (){var statearr_40275 = state_40264;
(statearr_40275[(9)] = inst_40261);

return statearr_40275;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_40264__$1,inst_40262);
} else {
if((state_val_40265 === (2))){
var state_40264__$1 = state_40264;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40264__$1,(4),ch);
} else {
if((state_val_40265 === (11))){
var inst_40244 = (state_40264[(8)]);
var inst_40253 = (state_40264[(2)]);
var inst_40239 = inst_40244;
var state_40264__$1 = (function (){var statearr_40280 = state_40264;
(statearr_40280[(10)] = inst_40253);

(statearr_40280[(7)] = inst_40239);

return statearr_40280;
})();
var statearr_40281_41213 = state_40264__$1;
(statearr_40281_41213[(2)] = null);

(statearr_40281_41213[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40265 === (9))){
var inst_40244 = (state_40264[(8)]);
var state_40264__$1 = state_40264;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40264__$1,(11),out,inst_40244);
} else {
if((state_val_40265 === (5))){
var inst_40244 = (state_40264[(8)]);
var inst_40239 = (state_40264[(7)]);
var inst_40248 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_40244,inst_40239);
var state_40264__$1 = state_40264;
if(inst_40248){
var statearr_40283_41214 = state_40264__$1;
(statearr_40283_41214[(1)] = (8));

} else {
var statearr_40284_41215 = state_40264__$1;
(statearr_40284_41215[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40265 === (10))){
var inst_40256 = (state_40264[(2)]);
var state_40264__$1 = state_40264;
var statearr_40286_41216 = state_40264__$1;
(statearr_40286_41216[(2)] = inst_40256);

(statearr_40286_41216[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40265 === (8))){
var inst_40239 = (state_40264[(7)]);
var tmp40282 = inst_40239;
var inst_40239__$1 = tmp40282;
var state_40264__$1 = (function (){var statearr_40287 = state_40264;
(statearr_40287[(7)] = inst_40239__$1);

return statearr_40287;
})();
var statearr_40288_41217 = state_40264__$1;
(statearr_40288_41217[(2)] = null);

(statearr_40288_41217[(1)] = (2));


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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_40289 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_40289[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_40289[(1)] = (1));

return statearr_40289;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_40264){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_40264);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e40296){var ex__37910__auto__ = e40296;
var statearr_40297_41218 = state_40264;
(statearr_40297_41218[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_40264[(4)]))){
var statearr_40298_41219 = state_40264;
(statearr_40298_41219[(1)] = cljs.core.first((state_40264[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41225 = state_40264;
state_40264 = G__41225;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_40264){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_40264);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_40302 = f__38027__auto__();
(statearr_40302[(6)] = c__38026__auto___41196);

return statearr_40302;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__40308 = arguments.length;
switch (G__40308) {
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
var c__38026__auto___41232 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_40360){
var state_val_40361 = (state_40360[(1)]);
if((state_val_40361 === (7))){
var inst_40355 = (state_40360[(2)]);
var state_40360__$1 = state_40360;
var statearr_40367_41233 = state_40360__$1;
(statearr_40367_41233[(2)] = inst_40355);

(statearr_40367_41233[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (1))){
var inst_40309 = (new Array(n));
var inst_40311 = inst_40309;
var inst_40313 = (0);
var state_40360__$1 = (function (){var statearr_40373 = state_40360;
(statearr_40373[(7)] = inst_40311);

(statearr_40373[(8)] = inst_40313);

return statearr_40373;
})();
var statearr_40374_41234 = state_40360__$1;
(statearr_40374_41234[(2)] = null);

(statearr_40374_41234[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (4))){
var inst_40320 = (state_40360[(9)]);
var inst_40320__$1 = (state_40360[(2)]);
var inst_40321 = (inst_40320__$1 == null);
var inst_40322 = cljs.core.not(inst_40321);
var state_40360__$1 = (function (){var statearr_40375 = state_40360;
(statearr_40375[(9)] = inst_40320__$1);

return statearr_40375;
})();
if(inst_40322){
var statearr_40376_41240 = state_40360__$1;
(statearr_40376_41240[(1)] = (5));

} else {
var statearr_40377_41241 = state_40360__$1;
(statearr_40377_41241[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (15))){
var inst_40348 = (state_40360[(2)]);
var state_40360__$1 = state_40360;
var statearr_40379_41242 = state_40360__$1;
(statearr_40379_41242[(2)] = inst_40348);

(statearr_40379_41242[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (13))){
var state_40360__$1 = state_40360;
var statearr_40381_41243 = state_40360__$1;
(statearr_40381_41243[(2)] = null);

(statearr_40381_41243[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (6))){
var inst_40313 = (state_40360[(8)]);
var inst_40344 = (inst_40313 > (0));
var state_40360__$1 = state_40360;
if(cljs.core.truth_(inst_40344)){
var statearr_40387_41244 = state_40360__$1;
(statearr_40387_41244[(1)] = (12));

} else {
var statearr_40388_41245 = state_40360__$1;
(statearr_40388_41245[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (3))){
var inst_40357 = (state_40360[(2)]);
var state_40360__$1 = state_40360;
return cljs.core.async.impl.ioc_helpers.return_chan(state_40360__$1,inst_40357);
} else {
if((state_val_40361 === (12))){
var inst_40311 = (state_40360[(7)]);
var inst_40346 = cljs.core.vec(inst_40311);
var state_40360__$1 = state_40360;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40360__$1,(15),out,inst_40346);
} else {
if((state_val_40361 === (2))){
var state_40360__$1 = state_40360;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40360__$1,(4),ch);
} else {
if((state_val_40361 === (11))){
var inst_40338 = (state_40360[(2)]);
var inst_40339 = (new Array(n));
var inst_40311 = inst_40339;
var inst_40313 = (0);
var state_40360__$1 = (function (){var statearr_40400 = state_40360;
(statearr_40400[(7)] = inst_40311);

(statearr_40400[(8)] = inst_40313);

(statearr_40400[(10)] = inst_40338);

return statearr_40400;
})();
var statearr_40404_41246 = state_40360__$1;
(statearr_40404_41246[(2)] = null);

(statearr_40404_41246[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (9))){
var inst_40311 = (state_40360[(7)]);
var inst_40336 = cljs.core.vec(inst_40311);
var state_40360__$1 = state_40360;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40360__$1,(11),out,inst_40336);
} else {
if((state_val_40361 === (5))){
var inst_40311 = (state_40360[(7)]);
var inst_40313 = (state_40360[(8)]);
var inst_40331 = (state_40360[(11)]);
var inst_40320 = (state_40360[(9)]);
var inst_40324 = (inst_40311[inst_40313] = inst_40320);
var inst_40331__$1 = (inst_40313 + (1));
var inst_40332 = (inst_40331__$1 < n);
var state_40360__$1 = (function (){var statearr_40408 = state_40360;
(statearr_40408[(11)] = inst_40331__$1);

(statearr_40408[(12)] = inst_40324);

return statearr_40408;
})();
if(cljs.core.truth_(inst_40332)){
var statearr_40409_41251 = state_40360__$1;
(statearr_40409_41251[(1)] = (8));

} else {
var statearr_40410_41252 = state_40360__$1;
(statearr_40410_41252[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (14))){
var inst_40351 = (state_40360[(2)]);
var inst_40353 = cljs.core.async.close_BANG_(out);
var state_40360__$1 = (function (){var statearr_40412 = state_40360;
(statearr_40412[(13)] = inst_40351);

return statearr_40412;
})();
var statearr_40413_41253 = state_40360__$1;
(statearr_40413_41253[(2)] = inst_40353);

(statearr_40413_41253[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (10))){
var inst_40342 = (state_40360[(2)]);
var state_40360__$1 = state_40360;
var statearr_40414_41254 = state_40360__$1;
(statearr_40414_41254[(2)] = inst_40342);

(statearr_40414_41254[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40361 === (8))){
var inst_40311 = (state_40360[(7)]);
var inst_40331 = (state_40360[(11)]);
var tmp40411 = inst_40311;
var inst_40311__$1 = tmp40411;
var inst_40313 = inst_40331;
var state_40360__$1 = (function (){var statearr_40415 = state_40360;
(statearr_40415[(7)] = inst_40311__$1);

(statearr_40415[(8)] = inst_40313);

return statearr_40415;
})();
var statearr_40416_41255 = state_40360__$1;
(statearr_40416_41255[(2)] = null);

(statearr_40416_41255[(1)] = (2));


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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_40417 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_40417[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_40417[(1)] = (1));

return statearr_40417;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_40360){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_40360);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e40418){var ex__37910__auto__ = e40418;
var statearr_40419_41260 = state_40360;
(statearr_40419_41260[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_40360[(4)]))){
var statearr_40420_41261 = state_40360;
(statearr_40420_41261[(1)] = cljs.core.first((state_40360[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41262 = state_40360;
state_40360 = G__41262;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_40360){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_40360);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_40421 = f__38027__auto__();
(statearr_40421[(6)] = c__38026__auto___41232);

return statearr_40421;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__40423 = arguments.length;
switch (G__40423) {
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
var c__38026__auto___41264 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__38027__auto__ = (function (){var switch__37906__auto__ = (function (state_40468){
var state_val_40469 = (state_40468[(1)]);
if((state_val_40469 === (7))){
var inst_40464 = (state_40468[(2)]);
var state_40468__$1 = state_40468;
var statearr_40471_41265 = state_40468__$1;
(statearr_40471_41265[(2)] = inst_40464);

(statearr_40471_41265[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (1))){
var inst_40424 = [];
var inst_40425 = inst_40424;
var inst_40426 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_40468__$1 = (function (){var statearr_40472 = state_40468;
(statearr_40472[(7)] = inst_40426);

(statearr_40472[(8)] = inst_40425);

return statearr_40472;
})();
var statearr_40476_41266 = state_40468__$1;
(statearr_40476_41266[(2)] = null);

(statearr_40476_41266[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (4))){
var inst_40429 = (state_40468[(9)]);
var inst_40429__$1 = (state_40468[(2)]);
var inst_40430 = (inst_40429__$1 == null);
var inst_40431 = cljs.core.not(inst_40430);
var state_40468__$1 = (function (){var statearr_40477 = state_40468;
(statearr_40477[(9)] = inst_40429__$1);

return statearr_40477;
})();
if(inst_40431){
var statearr_40478_41267 = state_40468__$1;
(statearr_40478_41267[(1)] = (5));

} else {
var statearr_40479_41268 = state_40468__$1;
(statearr_40479_41268[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (15))){
var inst_40425 = (state_40468[(8)]);
var inst_40456 = cljs.core.vec(inst_40425);
var state_40468__$1 = state_40468;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40468__$1,(18),out,inst_40456);
} else {
if((state_val_40469 === (13))){
var inst_40451 = (state_40468[(2)]);
var state_40468__$1 = state_40468;
var statearr_40483_41269 = state_40468__$1;
(statearr_40483_41269[(2)] = inst_40451);

(statearr_40483_41269[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (6))){
var inst_40425 = (state_40468[(8)]);
var inst_40453 = inst_40425.length;
var inst_40454 = (inst_40453 > (0));
var state_40468__$1 = state_40468;
if(cljs.core.truth_(inst_40454)){
var statearr_40484_41270 = state_40468__$1;
(statearr_40484_41270[(1)] = (15));

} else {
var statearr_40485_41271 = state_40468__$1;
(statearr_40485_41271[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (17))){
var inst_40461 = (state_40468[(2)]);
var inst_40462 = cljs.core.async.close_BANG_(out);
var state_40468__$1 = (function (){var statearr_40486 = state_40468;
(statearr_40486[(10)] = inst_40461);

return statearr_40486;
})();
var statearr_40487_41272 = state_40468__$1;
(statearr_40487_41272[(2)] = inst_40462);

(statearr_40487_41272[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (3))){
var inst_40466 = (state_40468[(2)]);
var state_40468__$1 = state_40468;
return cljs.core.async.impl.ioc_helpers.return_chan(state_40468__$1,inst_40466);
} else {
if((state_val_40469 === (12))){
var inst_40425 = (state_40468[(8)]);
var inst_40444 = cljs.core.vec(inst_40425);
var state_40468__$1 = state_40468;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_40468__$1,(14),out,inst_40444);
} else {
if((state_val_40469 === (2))){
var state_40468__$1 = state_40468;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_40468__$1,(4),ch);
} else {
if((state_val_40469 === (11))){
var inst_40433 = (state_40468[(11)]);
var inst_40429 = (state_40468[(9)]);
var inst_40425 = (state_40468[(8)]);
var inst_40441 = inst_40425.push(inst_40429);
var tmp40488 = inst_40425;
var inst_40425__$1 = tmp40488;
var inst_40426 = inst_40433;
var state_40468__$1 = (function (){var statearr_40489 = state_40468;
(statearr_40489[(7)] = inst_40426);

(statearr_40489[(12)] = inst_40441);

(statearr_40489[(8)] = inst_40425__$1);

return statearr_40489;
})();
var statearr_40490_41273 = state_40468__$1;
(statearr_40490_41273[(2)] = null);

(statearr_40490_41273[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (9))){
var inst_40426 = (state_40468[(7)]);
var inst_40437 = cljs.core.keyword_identical_QMARK_(inst_40426,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_40468__$1 = state_40468;
var statearr_40491_41274 = state_40468__$1;
(statearr_40491_41274[(2)] = inst_40437);

(statearr_40491_41274[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (5))){
var inst_40433 = (state_40468[(11)]);
var inst_40434 = (state_40468[(13)]);
var inst_40426 = (state_40468[(7)]);
var inst_40429 = (state_40468[(9)]);
var inst_40433__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_40429) : f.call(null, inst_40429));
var inst_40434__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_40433__$1,inst_40426);
var state_40468__$1 = (function (){var statearr_40492 = state_40468;
(statearr_40492[(11)] = inst_40433__$1);

(statearr_40492[(13)] = inst_40434__$1);

return statearr_40492;
})();
if(inst_40434__$1){
var statearr_40494_41275 = state_40468__$1;
(statearr_40494_41275[(1)] = (8));

} else {
var statearr_40495_41276 = state_40468__$1;
(statearr_40495_41276[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (14))){
var inst_40433 = (state_40468[(11)]);
var inst_40429 = (state_40468[(9)]);
var inst_40446 = (state_40468[(2)]);
var inst_40447 = [];
var inst_40448 = inst_40447.push(inst_40429);
var inst_40425 = inst_40447;
var inst_40426 = inst_40433;
var state_40468__$1 = (function (){var statearr_40496 = state_40468;
(statearr_40496[(14)] = inst_40448);

(statearr_40496[(7)] = inst_40426);

(statearr_40496[(15)] = inst_40446);

(statearr_40496[(8)] = inst_40425);

return statearr_40496;
})();
var statearr_40497_41277 = state_40468__$1;
(statearr_40497_41277[(2)] = null);

(statearr_40497_41277[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (16))){
var state_40468__$1 = state_40468;
var statearr_40498_41278 = state_40468__$1;
(statearr_40498_41278[(2)] = null);

(statearr_40498_41278[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (10))){
var inst_40439 = (state_40468[(2)]);
var state_40468__$1 = state_40468;
if(cljs.core.truth_(inst_40439)){
var statearr_40499_41279 = state_40468__$1;
(statearr_40499_41279[(1)] = (11));

} else {
var statearr_40500_41280 = state_40468__$1;
(statearr_40500_41280[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (18))){
var inst_40458 = (state_40468[(2)]);
var state_40468__$1 = state_40468;
var statearr_40501_41281 = state_40468__$1;
(statearr_40501_41281[(2)] = inst_40458);

(statearr_40501_41281[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_40469 === (8))){
var inst_40434 = (state_40468[(13)]);
var state_40468__$1 = state_40468;
var statearr_40502_41287 = state_40468__$1;
(statearr_40502_41287[(2)] = inst_40434);

(statearr_40502_41287[(1)] = (10));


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
var cljs$core$async$state_machine__37907__auto__ = null;
var cljs$core$async$state_machine__37907__auto____0 = (function (){
var statearr_40507 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_40507[(0)] = cljs$core$async$state_machine__37907__auto__);

(statearr_40507[(1)] = (1));

return statearr_40507;
});
var cljs$core$async$state_machine__37907__auto____1 = (function (state_40468){
while(true){
var ret_value__37908__auto__ = (function (){try{while(true){
var result__37909__auto__ = switch__37906__auto__(state_40468);
if(cljs.core.keyword_identical_QMARK_(result__37909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__37909__auto__;
}
break;
}
}catch (e40508){var ex__37910__auto__ = e40508;
var statearr_40513_41288 = state_40468;
(statearr_40513_41288[(2)] = ex__37910__auto__);


if(cljs.core.seq((state_40468[(4)]))){
var statearr_40514_41289 = state_40468;
(statearr_40514_41289[(1)] = cljs.core.first((state_40468[(4)])));

} else {
throw ex__37910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__37908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__41290 = state_40468;
state_40468 = G__41290;
continue;
} else {
return ret_value__37908__auto__;
}
break;
}
});
cljs$core$async$state_machine__37907__auto__ = function(state_40468){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__37907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__37907__auto____1.call(this,state_40468);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__37907__auto____0;
cljs$core$async$state_machine__37907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__37907__auto____1;
return cljs$core$async$state_machine__37907__auto__;
})()
})();
var state__38028__auto__ = (function (){var statearr_40515 = f__38027__auto__();
(statearr_40515[(6)] = c__38026__auto___41264);

return statearr_40515;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__38028__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
