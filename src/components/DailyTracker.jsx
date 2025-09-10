import React from 'react';

const DailyTracker = ({ 
  dailyDate, setDailyDate,
  satiety, setSatiety,
  water, setWater,
  fruitsVeggies, setFruitsVeggies,
  nutritionChoice, setNutritionChoice,
  rejuvenation, setRejuvenation,
  workout, setWorkout,
  extraWorkout, setExtraWorkout,
  weeklyBonus, setWeeklyBonus,
  specialEvents, setSpecialEvents,
  calculateDailyPoints,
  onSubmit,
  onBack
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '20px 0', padding: '20px', border: '2px solid #007bff', borderRadius: '8px', backgroundColor: '#f8f9fa', color: 'black' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <h2 style={{ color: '#007bff', margin: 0 }}>SHRED Daily Habit Tracker</h2>
        <button onClick={onBack}
                style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          ← Back to Dashboard
        </button>
      </div>

      <p style={{ textAlign: 'center', marginBottom: '20px' }}>
        Log your daily points here each day. Be consistent! Points will be updated weekly to our group contest so you can see where you rank.
      </p>
      
      {/* Date */}
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Date:</label>
        <input type="date" value={dailyDate} onChange={(e) => setDailyDate(e.target.value)}
               style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '200px' }} />
      </div>
      
      {/* Satiety Scale */}
      <div style={{ marginBottom: '15px', textAlign: 'center' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Satiety - Stayed within 3 to 6 on the hunger-satiety scale (30 points)</label>
        <select value={satiety} onChange={(e) => setSatiety(Number(e.target.value))} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '300px' }}>
          <option value={1}>1. Dizzy/Shaky</option>
          <option value={2}>2. Irritable/Headache</option>
          <option value={3}>3. Growling stomach</option>
          <option value={4}>4. 1st signs of hunger</option>
          <option value={5}>5. Physically full</option>
          <option value={6}>6. Satisfied</option>
          <option value={7}>7. Slightly uncomfortable/tired</option>
          <option value={8}>8. Need to unbutton pants fullness</option>
          <option value={9}>9. Thanksgiving full</option>
          <option value={10}>10. Feeling sick</option>
        </select>
      </div>
      
      {/* Daily Habits */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" checked={water} onChange={(e) => setWater(e.target.checked)} />
          Water - Drank at least 64 ounces of water (30 points)
        </label>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" checked={fruitsVeggies} onChange={(e) => setFruitsVeggies(e.target.checked)} />
          Ate at least 6 fruit and vegetable servings (30 points)
        </label>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" checked={nutritionChoice} onChange={(e) => setNutritionChoice(e.target.checked)} />
          Choice - Made a good nutritional choice (20 points)
        </label>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" checked={rejuvenation} onChange={(e) => setRejuvenation(e.target.checked)} />
          Rejuvenate habit - meditation or mindfulness (20 points)
        </label>
      </div>
      
      {/* Workout Section */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Workout completed:</label>
        <select value={workout} onChange={(e) => setWorkout(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '200px' }}>
          <option value="none">No workout</option>
          <option value="team">Team workout (40 points)</option>
          <option value="other">Other workout (20 points)</option>
        </select>
        
        {workout === 'team' && (
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
            <input type="checkbox" checked={extraWorkout} onChange={(e) => setExtraWorkout(e.target.checked)} />
            Extra workout on team workout day (10 points)
          </label>
        )}
      </div>
      
      {/* Weekly Bonus */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: 'black' }}>
          Weekly Bonus Challenge:
        </label>
        <select
          value={weeklyBonus}
          onChange={(e) => setWeeklyBonus(e.target.value)}
          style={{
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            width: '300px'
          }}
        >
          <option value="">Select weekly bonus...</option>
          <option value="yoga">Week 1: Yoga/Pilates/Tai Chi class (20 points)</option>
          <option value="affirmation">Week 2: Positive affirmation activity (30 points)</option>
          <option value="new_food">Week 3: Try new healthy food/recipe (10 points)</option>
          <option value="group_fitness">Week 4: Group fitness class (15 points)</option>
          <option value="social_media_fast">Week 5: Social media fast (15 points)</option>
        </select>
      </div>

      {/* Special Events */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: 'black' }}>
          Special Events (One-time bonuses):
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'black' }}>
            <input
              type="checkbox"
              checked={specialEvents.kickoff}
              onChange={(e) => setSpecialEvents({...specialEvents, kickoff: e.target.checked})}
            />
            Kick off (20 points)
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'black' }}>
            <input
              type="checkbox"
              checked={specialEvents.sleepLecture}
              onChange={(e) => setSpecialEvents({...specialEvents, sleepLecture: e.target.checked})}
            />
            Sleep Lecture 1/30/25 (25 points)
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'black' }}>
            <input
              type="checkbox"
              checked={specialEvents.nutritionLecture}
              onChange={(e) => setSpecialEvents({...specialEvents, nutritionLecture: e.target.checked})}
            />
            Nutrition Lecture with Jake (50 points)
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'black' }}>
            <input
              type="checkbox"
              checked={specialEvents.acupunctureLecture}
              onChange={(e) => setSpecialEvents({...specialEvents, acupunctureLecture: e.target.checked})}
            />
            Acupuncture lecture February 13th (25 points)
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'black' }}>
            <input
              type="checkbox"
              checked={specialEvents.meditationWorkshop}
              onChange={(e) => setSpecialEvents({...specialEvents, meditationWorkshop: e.target.checked})}
            />
            Intro to Meditation Workshop (50 points)
          </label>
        </div>
      </div>

      {/* Points Display */}
      <div style={{ 
        marginBottom: '20px', 
        padding: '15px', 
        backgroundColor: '#e8f5e8', 
        borderRadius: '6px',
        border: '2px solid #28a745',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#155724', margin: '0 0 10px 0' }}>
          Total Points: {calculateDailyPoints()}
        </h3>
      </div>
      
      {/* Submit Button */}
      <button onClick={onSubmit}
              style={{ padding: '12px 24px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
        Submit Daily Entry
      </button>
    </div>
  );
};

export default DailyTracker;
