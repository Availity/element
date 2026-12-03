import{j as o}from"./iframe-CrcGLVvk.js";import{C as p}from"./RadioGroup-BX_AWLNF.js";import{B as m}from"./index-CdhoJlJC.js";import{P as l}from"./index-BKnkVvgt.js";import{T as n}from"./index-C2aqIxrC.js";import{c as e,d as i}from"./index-BuQgW8Z7.js";import{G as d}from"./index-P_K2z3wz.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-T5U-Ld-0.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-CPqMbIOZ.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-Co_2tVHi.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-s4bY2oQx.js";import"./styled-CAv6Cwvf.js";import"./IconButton-QAJW_pwM.js";import"./memoTheme-B7DToaOQ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-D4z_Oc5J.js";import"./useTimeout-CFB_-B2l.js";import"./TransitionGroupContext-CM4pCI8B.js";import"./useForkRef-BK-zK7i-.js";import"./useEventCallback-BZJsM_5Q.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D0l-C9lG.js";import"./Tooltip-B7iTFHJu.js";import"./useTheme-CpHUuxFr.js";import"./useSlot-CMbV7PNb.js";import"./mergeSlotProps-U7hTfiyJ.js";import"./useControlled-D92KEtLh.js";import"./getReactElementRef-V9_q86je.js";import"./Portal-BjmOH2BQ.js";import"./utils-D1FK6Wct.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BTZ5wTmc.js";import"./Button-Bh9og0C_.js";import"./Paper-CxZRHQuE.js";import"./Typography-CunPPS84.js";import"./index-MVgG_W0q.js";import"./index-DkQayJH2.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-D5X2RMUi.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CzE8Birq.js";import"./formControlState-Dq1zat_P.js";import"./Select-D9Dzlke9.js";import"./SelectFocusSourceContext-DnFZWP0A.js";import"./Popover-CD5sinpU.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-0nXrt5Qa.js";import"./debounce-Be36O1Ab.js";import"./Modal-5SrtvBJc.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CX5TK3OU.js";import"./Fade-Bnf7Hwk7.js";import"./List-xpgiDFGx.js";import"./createSvgIcon-BxrC3rSt.js";import"./OutlinedInput-Cy8ZyYzp.js";import"./FormHelperText-DIu9jgUG.js";import"./FormControlLabel-Cu2YUAmL.js";import"./Switch-DK27W0ed.js";import"./SwitchBase-Cjn8Lo81.js";import"./Radio-BmkdriOO.js";import"./RadioGroup-DzyR2pih.js";import"./FormGroup-BnfjG82B.js";import"./Stack-UR4xro09.js";import"./styled-C-WwLZ0Z.js";import"./Box-BwSR6p7D.js";import"./Divider-aNxStzAR.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-_VTgVqaI.js";import"./Container-DAQ5mtxY.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
