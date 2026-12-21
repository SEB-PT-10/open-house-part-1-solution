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

const show = async (req, res) => {
    console.log(req.params.listingId)
    const foundListing = await Listing.findById(req.params.listingId)
    console.log(foundListing)
    res.render('listings/show.ejs', { listing: foundListing })
}

const edit = async (req, res) => {
    const foundListing = await Listing.findById(req.params.listingId)
    res.render('listings/edit.ejs', {listing: foundListing})
}

const update = async (req, res) => {
    console.log(req.body)
    const updatedListing = await Listing.findByIdAndUpdate(req.params.listingId, req.body, { runValidators: true })
    console.log(updatedListing)
    res.redirect(`/listings/${req.params.listingId}`)
}

const deleteListing = async (req, res) => {
    await Listing.findByIdAndDelete(req.params.listingId)
    res.redirect('/listings')
}


module.exports = {
    index,
    showNewForm,
    create,
    show,
    edit,
    update,
    deleteListing,
}