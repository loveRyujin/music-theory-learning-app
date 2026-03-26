# Teacher-Led Lesson Experience Design

## Overview

This spec defines the next product iteration for the music theory learning app. The focus of this iteration is not new product surface area, but a stronger learning experience inside the existing course flow.

The primary goal is to make lesson pages feel like a warm beginner lesson led by a real teacher, not a generic information page. The supporting goal is to make the course overview feel more like a real learning path, where the learner understands why a lesson appears in a certain order and what comes next.

This iteration should preserve the current product shape:

- course-first learning
- beginner-friendly scope
- Web delivery
- no heavy practice system

## Product Goal

Turn the current lesson experience into a more guided, teacher-led reading flow for absolute beginners.

By the end of this iteration, a user opening a lesson should feel that:

- the lesson is speaking to them, not just defining terms
- the page has a clear teaching rhythm
- confusing points are anticipated and explained gently
- the connection to the next lesson is obvious

## Scope

This iteration covers:

- lesson page structure and presentation
- lesson content model extensions needed to support guided teaching
- course overview enhancements that strengthen path and sequence
- regression tests for the new structure and key teaching content

This iteration does not cover:

- audio features
- quizzes or interactive drills
- AI tutoring
- recommendation engines
- major account or data model changes

## Experience Direction

### Primary Direction: Teacher-Led Lesson Pages

Lesson pages should feel like a gentle beginner teacher is walking the learner through one concept at a time.

The tone should be:

- warm
- encouraging
- beginner-aware
- clear without becoming overly academic

The tone should not be:

- encyclopedic
- overly abstract
- childish
- marketing-heavy

### Secondary Direction: Path-Oriented Course Overview

The course overview should act like a route map. It should explain where the learner is, why the current lesson matters, and what the next step is.

The course page is a support layer for the lesson pages, not the other way around.

## Lesson Page Design

The lesson page should be restructured into a guided reading experience with the following order.

### 1. Opening Introduction

Each lesson should begin with a short teacher-style opening paragraph.

Purpose:

- bring the learner into the lesson gently
- explain why this topic matters before giving definitions
- reduce beginner anxiety

This opening should sound like a teacher starting a class, not like a glossary entry.

### 2. Lesson Goal

The lesson goal should remain visible near the top, but should read like a natural learning objective rather than a product metadata field.

Example shape:

- “这一节你先不用把所有术语记住，先抓住一个核心区别……”
- “学完这一节，你应该能分清……”

### 3. Guided Teaching Sections

The main body of the lesson should still be broken into sections, but each section should feel more taught and less dumped.

Each section should ideally support:

- a local teaching question or teaching focus
- a clear explanation
- a short practical example or interpretation

The visual presentation should make it easy to read in sequence without feeling like isolated cards.

### 4. Teaching Tips

Each lesson should usually contain one or two lightweight teacher tips. The exact number may vary by lesson, but every lesson should include at least one such tip if it helps a beginner avoid confusion.

These tips are not trivia. They exist to address common beginner confusion, such as:

- easy-to-mix-up terms
- what not to overcomplicate yet
- how to remember a concept

These tips should visually stand apart from the main body, but remain quiet and integrated with the paper/classroom visual system.

### 5. Lesson Recap

The recap should feel like a teacher closing the page:

- what the learner should leave with
- what the core takeaway actually is
- why the next lesson naturally follows

It should not just repeat the opening summary.

## Course Overview Design

The course overview should become more path-aware.

Each lesson item should communicate not only title and summary, but also why that lesson exists in the sequence.

Desired outcomes:

- the learner understands why lesson 2 follows lesson 1
- the learner sees the route as a progression, not a flat list
- the current step and next step feel intentional

Enhancements may include:

- a stronger stage description
- a “why this comes now” hint
- clearer emphasis on current lesson and next lesson

The course page should still stay light. It must not become a dashboard.

## Content Model Changes

The lesson content model should be extended only as much as needed to support the guided teaching structure.

The model should support content such as:

- opening introduction as a new lesson field
- teaching tips as a new lesson field
- section-level examples or guidance, either as new section fields or an equivalent lightweight extension
- path-role text for the course overview as a new lesson field

The current summary and goal fields should remain, but the goal copy should be rewritten in a more teacher-led voice rather than replaced with a different concept.

The model should remain simple and local-file based.

Avoid adding fields that belong to future systems such as assessment, audio, analytics, or recommendation.

## Visual Direction

This iteration should continue the existing music classroom and paper handout direction.

### Lesson Page Visual Goals

- reading-first layout
- stronger editorial rhythm
- teacher-tip blocks that feel like margin notes or gentle callouts
- clear hierarchy from opening to recap
- less “stack of generic cards,” more “guided handout”

### Course Page Visual Goals

- sequence should feel intentional
- current and next steps should be legible at a glance
- layout should remain warm and restrained

The design should avoid:

- flashy app-dashboard styling
- heavy gamification language
- over-designed decorative clutter

## Testing Requirements

This iteration should strengthen tests in ways that reflect real user value.

Tests should verify:

- lesson pages render the new guided structure
- key teacher-led content appears where expected
- missing lesson behavior still works
- course overview still renders all lessons in order
- path-oriented content does not break current navigation
- progress behavior remains intact

Tests should not become brittle snapshots of decorative styling.

## Constraints

- stay within the current Next.js app structure
- preserve current course-first architecture
- keep the experience accessible on mobile and desktop
- do not expand scope into practice systems
- keep the implementation incremental and testable

## Success Criteria

This iteration is successful if:

- lesson pages feel clearly more guided and more human
- course overview better communicates learning order and next step
- lesson content becomes more usable for true beginners
- tests meaningfully protect the new structure
- the app still passes test, lint, and build verification
