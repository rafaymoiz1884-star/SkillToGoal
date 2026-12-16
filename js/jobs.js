/* ==========================================================================
   SkillToGoal — matching.js
   Rule-based matching demo. NO AI is used. The scoring is a transparent
   weighted formula:
       Skills        40%
       Qualification 25%
       Experience    20%
       Location      15%
   This file also exposes helpers used by dashboards to render match scores.
   ========================================================================== */

   const MatchEngine = (() => {
    'use strict';
  
    const WEIGHTS = { skills: 40, qualification: 25, experience: 20, location: 15 };
  
    /**
     * Compute a match score between a candidate profile and a job.
     * Both objects are simple demo objects.
     *
     * candidate = {
     *   skills: ['HTML','CSS', ...],
     *   qualification: 'Diploma' | 'Degree' | 'Masters',
     *   experienceYears: 2,
     *   location: 'Colombo, Sri Lanka',
     *   preferredLocations: ['Colombo','Remote']
     * }
     *
     * job = { skills, qualification, experienceYears, location, type }
     */
    function score(candidate, job) {
      const breakdown = {
        skills:        scoreSkills(candidate.skills, job.skills),
        qualification: scoreQualification(candidate.qualification, job.qualification),
        experience:    scoreExperience(candidate.experienceYears, job.experienceYears),
        location:      scoreLocation(candidate, job.location)
      };
  
      const total =
        (breakdown.skills        / 100) * WEIGHTS.skills +
        (breakdown.qualification / 100) * WEIGHTS.qualification +
        (breakdown.experience    / 100) * WEIGHTS.experience +
        (breakdown.location      / 100) * WEIGHTS.location;
  
      return {
        total: Math.round(total),
        breakdown,
        weights: WEIGHTS,
        matchedSkills: (candidate.skills || []).filter(s =>
          (job.skills || []).map(x => x.toLowerCase()).includes(s.toLowerCase())
        )
      };
    }
  
    function scoreSkills(candidateSkills = [], jobSkills = []) {
      if (!jobSkills.length) return 100;
      const set = new Set(candidateSkills.map(s => s.toLowerCase()));
      const matched = jobSkills.filter(s => set.has(s.toLowerCase())).length;
      return Math.round((matched / jobSkills.length) * 100);
    }
  
    function scoreQualification(candidate, required) {
      if (!required) return 100;
      const levels = { 'none': 0, 'certificate': 1, 'diploma': 2, 'degree': 3, 'masters': 4, 'phd': 5 };
      const c = levels[(candidate || '').toLowerCase()] ?? 0;
      const r = levels[(required || '').toLowerCase()] ?? 0;
      if (c >= r) return 100;
      return Math.max(0, Math.round((c / r) * 100));
    }
  
    function scoreExperience(candidateYears = 0, requiredYears = 0) {
      if (!requiredYears) return 100;
      if (candidateYears >= requiredYears) return 100;
      return Math.round((candidateYears / requiredYears) * 100);
    }
  
    function scoreLocation(candidate, jobLocation) {
      if (!jobLocation) return 100;
      const jobLoc = jobLocation.toLowerCase();
      const prefs = (candidate.preferredLocations || []).map(l => l.toLowerCase());
      const candLoc = (candidate.location || '').toLowerCase();
  
      if (jobLoc.includes('remote') && (prefs.includes('remote') || candLoc.includes('remote'))) return 100;
      if (candLoc && jobLoc.includes(candLoc.split(',')[0].trim())) return 100;
      if (prefs.some(p => jobLoc.includes(p))) return 90;
      return 55; // different location — partial score
    }
  
    /* ------------------------------------------------------------------
       Demo candidate used on dashboards
       ------------------------------------------------------------------ */
    const DEMO_CANDIDATE = {
      name: 'Ayesha Perera',
      qualification: 'Diploma',
      experienceYears: 1.5,
      location: 'Colombo, Sri Lanka',
      preferredLocations: ['Colombo', 'Remote'],
      skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Git']
    };
  
    /* ------------------------------------------------------------------
       Score a list of jobs against a candidate and return sorted results
       ------------------------------------------------------------------ */
    function rankJobs(candidate, jobs) {
      return jobs
        .map(job => ({
          job,
          result: score(candidate, {
            skills: job.skills,
            qualification: job.experience === 'Senior' ? 'Degree' : 'Diploma',
            experienceYears: job.experience === 'Senior' ? 4 : job.experience === 'Mid' ? 2 : 0.5,
            location: job.location
          })
        }))
        .sort((a, b) => b.result.total - a.result.total);
    }
  
    return { WEIGHTS, score, rankJobs, DEMO_CANDIDATE };
  })();