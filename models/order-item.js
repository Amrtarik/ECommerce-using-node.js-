const mongoose= require('mongoose');
const { Product } = require('./product');
const orderItemSchema= mongoose.Schema({
    

        
        quantity:{
            type:Number,
            required:true
        },
        Product:{
            type: mongoose.Schema.Types.ObjectId,
            ref:'Product'}

});
orderItemSchema.virtual('id').get(function() {
    return this._id.toHexString();
});

exports.OrderItem= mongoose.model('OrderItem', orderItemSchema);