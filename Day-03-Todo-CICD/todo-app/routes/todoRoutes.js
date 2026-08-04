const express = require("express");
const router = express.Router();

const db = require("../db/db");


// GET ALL TODOS

router.get("/", (req, res) => {

    db.query("SELECT * FROM todos", (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

});


// ADD TODO

router.post("/", (req, res) => {

    const { task } = req.body;

    db.query(

        "INSERT INTO todos(task) VALUES(?)",

        [task],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({ message: "Todo Added" });

        }

    );

});


// UPDATE TODO

router.put("/:id", (req, res) => {

    db.query(

        "UPDATE todos SET completed = NOT completed WHERE id=?",

        [req.params.id],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({ message: "Todo Updated" });

        }

    );

});


// DELETE TODO

router.delete("/:id", (req, res) => {

    db.query(

        "DELETE FROM todos WHERE id=?",

        [req.params.id],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({ message: "Todo Deleted" });

        }

    );

});

module.exports = router;