const Listing = require('../models/listing')

// controller functions go here
const index = async (req, res) => {
    const foundListings = await Listing.find()
    console.log(foundListings)
    res.render('listings/index.ejs', { listings: foundListings })
}

const showNewForm = (req, res) => {
    res.render('listings/new.ejs')
}

const create = async (req, res) => {
    if(req.body.image === ''){
        delete req.body.image
    }
    
    console.log(req.body)

    const createdListing = await Listing.create(req.body)
    console.log(createdListing)
    res.redirect('/listings')
}

module.exports = {
    index,
    showNewForm,
    create
}