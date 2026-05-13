using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineExam.API.Data;
using OnlineExam.API.Models;

namespace OnlineExam.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ExamController : ControllerBase
{
    private readonly AppDbContext _context;

    public ExamController(AppDbContext context)
    {
        _context = context;
    }

    // GET QUESTIONS
    [Authorize]
    [HttpGet("questions")]
    public IActionResult GetQuestions()
    {
        var questions = _context.Questions.ToList();

        return Ok(questions);
    }

    // ADD QUESTION
    [HttpPost("add-question")]
    public IActionResult AddQuestion(Question question)
    {
        _context.Questions.Add(question);

        _context.SaveChanges();

        return Ok("Question Added");
    }
}