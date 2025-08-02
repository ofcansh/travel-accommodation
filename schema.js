const Joi = require('joi');

module.exports.listingSchema = Joi.object({
    listing:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        image: Joi.string().uri().allow('').message('Image must be a valid URL or empty'),
        price:Joi.number().required().min(0),
        location:Joi.string().required(),
        country:Joi.string().required()
    })
});
